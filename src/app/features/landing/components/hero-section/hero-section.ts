import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteConfigService } from '../../../../core/services/site-config.service';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss'
})
export class HeroSection {
  private readonly siteConfig = inject(SiteConfigService);
  private readonly destroyRef = inject(DestroyRef);

  readonly cfg = this.siteConfig.config;
  readonly slides = computed(() => this.cfg().heroSlides ?? []);
  readonly hasMultipleSlides = computed(() => this.slides().length > 1);

  readonly activeIndex = signal(0);
  readonly selectedVariantIndex = signal(0);
  readonly isPaused = signal(false);
  readonly resolvedBg = signal('linear-gradient(135deg, #e0f2fe 0%, #eef4fa 50%, #cbf3f0 100%)');

  readonly activeSlide = computed(() => {
    const list = this.slides();
    if (list.length === 0) return null;
    return list[this.activeIndex() % list.length];
  });

  readonly nextSlidePreview = computed(() => {
    const list = this.slides();
    if (list.length <= 1) return null;
    return list[(this.activeIndex() + 1) % list.length];
  });

  readonly formattedCounter = computed(() => {
    const totalCount = this.slides().length;
    if (totalCount === 0) return '00 / 00';
    const current = String((this.activeIndex() % totalCount) + 1).padStart(2, '0');
    const total = String(totalCount).padStart(2, '0');
    return `${current} / ${total}`;
  });

  constructor() {
    // Automatically sync background gradient from Admin Panel config or extract from image
    effect(() => {
      const slide = this.activeSlide();
      if (!slide) return;

      if (slide.bgGradient && slide.bgGradient !== 'auto') {
        this.resolvedBg.set(slide.bgGradient);
      } else {
        this.extractGradientFromImage(slide.imageUrl);
      }
    });

    // Auto-loop through slides every 5 seconds when more than 1 slide exists
    const timer = setInterval(() => {
      if (this.hasMultipleSlides() && !this.isPaused()) {
        this.nextSlide();
      }
    }, 5000);

    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  nextSlide(): void {
    const count = this.slides().length;
    if (count <= 1) return;
    this.activeIndex.update((i) => (i + 1) % count);
    this.selectedVariantIndex.set(0);
  }

  prevSlide(): void {
    const count = this.slides().length;
    if (count <= 1) return;
    this.activeIndex.update((i) => (i - 1 + count) % count);
    this.selectedVariantIndex.set(0);
  }

  goToSlide(index: number): void {
    if (index < 0 || index >= this.slides().length) return;
    this.activeIndex.set(index);
    this.selectedVariantIndex.set(0);
  }

  selectVariant(index: number): void {
    this.selectedVariantIndex.set(index);
  }

  pauseAutoPlay(): void {
    this.isPaused.set(true);
  }

  resumeAutoPlay(): void {
    this.isPaused.set(false);
  }

  private extractGradientFromImage(imageUrl: string): void {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = 24;
        canvas.height = 24;
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;

        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }

        if (count > 0) {
          r = Math.round(r / count);
          g = Math.round(g / count);
          b = Math.round(b / count);
          this.resolvedBg.set(
            `linear-gradient(135deg, rgba(${r}, ${g}, ${b}, 0.18) 0%, #f8fafc 55%, rgba(${r}, ${g}, ${b}, 0.32) 100%)`
          );
        }
      } catch {
        this.resolvedBg.set('linear-gradient(135deg, #e0f2fe 0%, #eef4fa 50%, #cbf3f0 100%)');
      }
    };
  }
}