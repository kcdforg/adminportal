import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostExcerptComponent } from './post-excerpt.component';

describe('PostExcerptComponent', () => {
  let fixture: ComponentFixture<PostExcerptComponent>;

  beforeEach(async () => {
    (globalThis as { ResizeObserver: unknown }).ResizeObserver = class {
      observe(): void {}
      disconnect(): void {}
    };

    await TestBed.configureTestingModule({ imports: [PostExcerptComponent] }).compileComponents();
    fixture = TestBed.createComponent(PostExcerptComponent);
    fixture.componentRef.setInput('text', 'A long post body');
    fixture.componentRef.setInput('expandable', true);
    fixture.detectChanges();
  });

  it('expands and collapses long content when opted in', () => {
    const component = fixture.componentInstance;
    component.truncated = true;
    fixture.detectChanges();

    const control: HTMLButtonElement = fixture.nativeElement.querySelector('.read-more');
    control.click();
    fixture.detectChanges();

    expect(component.expanded).toBeTrue();
    expect(fixture.nativeElement.querySelector('.excerpt-text').classList).toContain('expanded');
    expect(fixture.nativeElement.querySelector('.read-more').textContent).toContain('Show less');

    fixture.nativeElement.querySelector('.read-more').click();
    fixture.detectChanges();
    expect(component.expanded).toBeFalse();
  });

  it('does not render a read-more control for short content', () => {
    expect(fixture.nativeElement.querySelector('.read-more')).toBeNull();
  });
});
