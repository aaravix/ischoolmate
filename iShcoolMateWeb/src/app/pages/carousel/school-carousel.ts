import { isPlatformBrowser } from '@angular/common';
import { Component, inject, Input, OnChanges, OnDestroy, PLATFORM_ID } from '@angular/core';

export interface SchoolCarouselSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  actionLabel: string;
  actionUrl: string;
}

@Component({
  selector: 'app-school-carousel',
  standalone: true,
  templateUrl: './school-carousel.html',
  styleUrl: './school-carousel.css'
})
export class SchoolCarousel implements OnChanges, OnDestroy {
  @Input() slides: readonly SchoolCarouselSlide[] = [];
  @Input() autoPlayIntervalMs = 6500;

  activeIndex = 0;
  userPaused = false;
  private pointerInside = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private readonly platformId = inject(PLATFORM_ID);

  ngOnChanges(): void {
    if (this.activeIndex >= this.slides.length) this.activeIndex = 0;
    this.updateAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  next(): void {
    this.showSlide(this.activeIndex + 1);
  }

  previous(): void {
    this.showSlide(this.activeIndex - 1);
  }

  showSlide(index: number): void {
    if (!this.slides.length) return;
    this.activeIndex = (index + this.slides.length) % this.slides.length;
    this.updateAutoPlay();
  }

  togglePlayback(): void {
    this.userPaused = !this.userPaused;
    this.updateAutoPlay();
  }

  pauseOnHover(): void {
    this.pointerInside = true;
    this.stopAutoPlay();
  }

  resumeAfterHover(): void {
    this.pointerInside = false;
    this.updateAutoPlay();
  }

  private updateAutoPlay(): void {
    this.stopAutoPlay();
    if (
      !isPlatformBrowser(this.platformId)
      || this.slides.length < 2
      || this.userPaused
      || this.pointerInside
      || this.autoPlayIntervalMs <= 0
      || this.prefersReducedMotion()
    ) {
      return;
    }

    this.timer = setInterval(() => {
      this.activeIndex = (this.activeIndex + 1) % this.slides.length;
    }, this.autoPlayIntervalMs);
  }

  private stopAutoPlay(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
