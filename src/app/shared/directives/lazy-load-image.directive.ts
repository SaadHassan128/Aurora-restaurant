import { Directive, ElementRef, Input, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appLazyLoad]',
  standalone: true
})
export class LazyLoadImageDirective implements OnInit {
  @Input() appLazyLoad = '';
  @Input() placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20"%3ELoading...%3C/text%3E%3C/svg%3E';

  private el = inject(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    // Set placeholder immediately
    this.el.nativeElement.src = this.placeholder;

    // Create intersection observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.loadImage();
          }
        });
      },
      {
        rootMargin: '50px' // Start loading when within 50px of viewport
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private loadImage(): void {
    const img = new Image();
    img.onload = () => {
      this.el.nativeElement.src = this.appLazyLoad;
      this.el.nativeElement.classList.add('fade-in');
    };
    img.onerror = () => {
      this.el.nativeElement.src = this.placeholder;
    };
    img.src = this.appLazyLoad;

    // Stop observing after loading
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
