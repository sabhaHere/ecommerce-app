import { Component, inject } from '@angular/core';
import { ProductCategories } from '../../../components/category-card/category-card';
import { SubHeader } from "../../../components/sub-header/sub-header";
import { productStore } from '../../../product.store';

@Component({
  selector: 'app-top-categories',
  imports: [ProductCategories, SubHeader],
  template: `
    <section class="relative isolate w-full box-border p-4 sm:p-5 md:p-6">
      <video
        class="absolute inset-0 -z-20 w-full h-full object-cover pointer-events-none"
        src="/video1.mp4"
        autoplay
        loop
        muted
        playsinline
        preload="metadata"
        aria-hidden="true">
      </video>

      <div class="absolute inset-0 -z-10 bg-black/28"></div>

      <app-sub-header header="Shop By Category" />

      <div class="flex flex-wrap justify-center gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-4 py-12">
        @for (cat of store.categories(); track cat.id) {
          <app-product-categories
            class="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.75rem)] xl:w-[calc(16.666%-0.834rem)]"
            [categoryItem]="cat"
          />
        }
      </div>
    </section>
  `,
  styles: ``,
})
export class TopCategories {
  store = inject(productStore);
}