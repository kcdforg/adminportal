import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, input, OnDestroy, viewChild } from '@angular/core';

@Component({
  selector: 'app-post-excerpt',
  template: `
    <p #paragraph class="excerpt-text" [class.expanded]="expanded">{{ text() }}</p>
    @if (truncated || expanded) {
      @if (expandable()) {
        <button class="read-more" type="button" (click)="toggle($event)" [attr.aria-expanded]="expanded">
          {{ expanded ? 'Show less' : 'Read more' }}
        </button>
      } @else {
        <span class="read-more">Read more</span>
      }
    }
  `,
  styles: `
    :host { display: block; }
    .excerpt-text {
      display: -webkit-box;
      margin: 0;
      overflow: hidden;
      color: var(--app-text-muted, #52645a);
      font-size: 0.86rem;
      line-height: 1.55;
      white-space: pre-line;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 4;
    }
    .excerpt-text.expanded {
      display: block;
      overflow: visible;
    }
    .read-more {
      display: inline-block;
      margin-top: 0.35rem;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--app-primary, #244b36);
      font: inherit;
      font-size: 0.82rem;
      font-weight: 750;
      cursor: pointer;
    }
    .read-more:focus-visible {
      outline: 2px solid var(--app-focus, #087a70);
      outline-offset: 2px;
    }
  `,
})
export class PostExcerptComponent implements AfterViewInit, OnDestroy {
  private readonly changeDetector = inject(ChangeDetectorRef);
  readonly text = input.required<string>();
  readonly expandable = input(false);
  private readonly paragraph = viewChild.required<ElementRef<HTMLElement>>('paragraph');
  private observer?: ResizeObserver;
  truncated = false;
  expanded = false;

  toggle(event?: Event): void {
    event?.stopPropagation();
    if (!this.expandable() || (!this.truncated && !this.expanded)) return;
    this.expanded = !this.expanded;
  }

  ngAfterViewInit(): void {
    const element = this.paragraph().nativeElement;
    this.observer = new ResizeObserver(() => {
      const truncated = element.scrollHeight > element.clientHeight + 1;
      if (truncated !== this.truncated) {
        this.truncated = truncated;
        this.changeDetector.detectChanges();
      }
    });
    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
