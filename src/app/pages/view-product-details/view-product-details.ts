import { Component, computed, inject, input } from '@angular/core';
import { productStore } from '../../product.store';
import { BackButton } from "../../components/back-button/back-button";
import { RouterLink } from '@angular/router';
import { ProductInfo } from "./product-info/product-info";
import { ViewReviews } from './view-reviews/view-reviews';

@Component({
  selector: 'app-view-product-details',
  imports: [BackButton, ProductInfo,ViewReviews],
  template: `<div class="mx-auto max-w-[1200px] py-6"> 
        <app-back-button class="mb-4" [navigateTo]="backRoutes()">Continue Shopping</app-back-button>
        @if(store.selectedProduct();as product){
          <div class="flex gap-8 mb-8">
            <img src="{{product.imageUrl}}" class="w-[400px] h-[400px] object-cover rounded-lg" alt="{{product.name}}" [style.view-transition-name]="'product-image-' + product.id">
            <div class="flex-1">
              <app-product-info [products]="product"></app-product-info>
              
          </div>
         
        </div>
        <app-view-reviews [product]="product"></app-view-reviews>
        }
         
  </div> `,
  styles: ``,
})
export default class ViewProductDetails {
  productId = input.required<string>();
  store = inject(productStore);

  constructor() {
    this.store.setSelectedProductId(this.productId);
  }

  backRoutes = computed(() => `/products/${this.store.category()}`);
}
