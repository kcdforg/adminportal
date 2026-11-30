import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, input, OnDestroy, viewChild } from '@angular/core';

@Component({
  selector: 'app-post-excerpt',
  template: `
    <p #paragraph class="excerpt-text">{{ text() }}</p>
    @if (truncated) {
      <span class="read-more">Read more</span>
    }
  `,
  styles: `
    :host { display: block; }
    .excerpt-text {
      display: -webkit-box;
      margin: 0;
      overflow: hidden;
      color: #68766d;
      font-size: 0.86rem;
      line-height: 1.55;
      white-space: pre-line;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 4;
    }
    .read-more {
      display: inline-block;
      margin-top: 0.35rem;
      color: #315f45;
      font-size: 0.82rem;
      font-weight: 700;
    }
  `,
})
export class PostExcerptComponent implements AfterViewInit, OnDestroy {
  private readonly changeDetector = inject(ChangeDetectorRef);
  readonly text = input.required<string>();
  private readonly paragraph = viewChild.required<ElementRef<HTMLElement>>('paragraph');
  private observer?: ResizeObserver;
  truncated = false;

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
