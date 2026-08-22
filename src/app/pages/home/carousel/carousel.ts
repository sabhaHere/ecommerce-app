import { afterRenderEffect, Component, computed, DestroyRef, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { CarouselSlide } from '../../../models/carouselSlide';

@Component({
  selector: 'app-carousel',
  imports: [],
template: `<div class="carousel">
    <div class="carousel__track" #track (scroll.passive)="onScroll()">
      @for (slide of slides(); track slide.id; let i = $index) {
        <div class="carousel__slide">
          @if (slide.isvideo) {
            <video
              [src]="slide.imageUrl"
              autoplay
              loop
              muted
              playsinline
              preload="metadata">
            </video>
          } @else {
            <img [src]="slide.imageUrl" [alt]="slide.title ?? ''" loading="lazy" />
          }

          @if (slide.title || slide.link) {
            <div class="carousel__overlay"></div>
            <div class="carousel__caption" [class.carousel__caption--active]="activeIndex() === i">
              @if (slide.title) {
                <h3 class="carousel__title">{{ slide.title }}</h3>
              }
              @if (slide.link) {
                <a [href]="slide.link" class="carousel__cta">Shop Now</a>
              }
            </div>
          }
        </div>
      }
    </div>

    <button class="carousel__nav carousel__nav--prev" (click)="prev()" [disabled]="isFirst() && autoPlay() < 0" aria-label="Previous slide">‹</button>
    <button class="carousel__nav carousel__nav--next" (click)="next()" [disabled]="isLast() && autoPlay() < 0" aria-label="Next slide">›</button>
  </div>`,
styles: `
  .carousel{
    position:relative;
    overflow:hidden;

    &__track{
      display:flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      &::-webkit-scrollbar {display:none}
    }
    &__slide{
      flex: 0 0 100%;
      scroll-snap-align:start;
      position: relative;
      img, video{
        width:100%;
        display:block;
        aspect-ratio: 12/6;
        object-fit: cover;
      }
    }
    /* subtle left-side scrim so text stays readable over any image */
    &__overlay{
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to right,
        rgba(0,0,0,.55) 0%,
        rgba(0,0,0,.28) 35%,
        rgba(0,0,0,0) 65%
      );
      pointer-events: none;
    }
    &__caption{
      position: absolute;
      top: 50%;
      left: 5%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      max-width: 40%;
    }
    &__title{
      margin: 0;
      color: #fff;
      font-size: clamp(1.1rem, 2.2vw, 1.75rem);
      font-weight: 600;
      line-height: 1.3;
      letter-spacing: -0.01em;
      text-shadow: 0 1px 4px rgba(0,0,0,.4);
    }
    &__cta{
      padding: 11px 24px;
      background: #fff;
      color: #111;
      text-decoration: none;
      font-weight: 600;
      font-size: .875rem;
      letter-spacing: .02em;
      border-radius: 4px;
      white-space: nowrap;
      transition: background .2s ease, transform .15s ease;
      &:hover{
        background: #eee;
        transform: translateY(-1px);
      }
      &:active{
        transform: translateY(0);
      }
    }
    &__nav{
      position:absolute;
      top:50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color:white;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      cursor: pointer;
      z-index: 2;
      &:disabled{ opacity:.4; cursor:default; }
      &--prev { left: 8px; }
      &--next { right: 8px; }
    }
    .dot{
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgba(255,255,255,.5);
      border: none;
      cursor: pointer;
      &--active {background: #fff;}
    }
  }
  `,
})
export class Carousel {
  slides = input.required<CarouselSlide[]>();
  autoPlay = input<number>(4000);

  activeIndex = signal(0);
  isFirst = computed(() => this.activeIndex() === 0);
  isLast = computed(() => this.activeIndex() === this.slides().length - 1);

  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  private autoPlayHandle?: ReturnType<typeof setInterval>;
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterRenderEffect(() => {
      this.startAutoPlay();
    });
    this.destroyRef.onDestroy(() => {
      clearInterval(this.autoPlayHandle);
    });
  }

  startAutoPlay() {
    clearInterval(this.autoPlayHandle);
    if (this.autoPlay() < 0) return;
    this.autoPlayHandle = setInterval(() => this.next(), this.autoPlay());
  }

  scrollTo(index: number, smooth = true) {
    const el = this.track().nativeElement;
    const slideEl = el.children[index] as HTMLElement | undefined;
    if (!slideEl) return;
    el.scrollTo({ left: slideEl.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    this.activeIndex.set(index);
  }

  next() {
    const total = this.slides().length;
    const wrapping = this.activeIndex() === total - 1;
    const nextIndex = (this.activeIndex() + 1) % total;
    this.scrollTo(nextIndex, !wrapping);
  }

  prev() {
    const total = this.slides().length;
    const wrapping = this.activeIndex() === 0;
    const prevIndex = (this.activeIndex() - 1 + total) % total;
    this.scrollTo(prevIndex, !wrapping);
  }

  onScroll() {
    const el = this.track().nativeElement;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== this.activeIndex()) this.activeIndex.set(index);
  }
}