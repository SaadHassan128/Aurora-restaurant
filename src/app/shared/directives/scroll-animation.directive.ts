import { Directive, ElementRef, Input, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appScrollAnimation]',
  standalone: true
})
export class ScrollAnimationDirective implements OnInit {
  @Input() animationType: 'fade-in' | 'slide-up' | 'scale-in' = 'fade-in';
  @Input() delay = 0;

  private el = inject(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    // Initially hide element
    this.el.nativeElement.style.opacity = '0';

    // Create intersection observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              this.animate();
            }, this.delay);
          }
        });
      },
      {
        threshold: 0.1
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private animate(): void {
    this.el.nativeElement.style.opacity = '1';
    this.el.nativeElement.classList.add(`animate-${this.animationType}`);

    // Stop observing after animation
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
