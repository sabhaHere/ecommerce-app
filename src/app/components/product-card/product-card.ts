import { Component, computed, inject, input, output } from '@angular/core';
import { Product } from '../../models/products';
import { MatAnchor } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { productStore } from '../../product.store';

@Component({
  selector: 'app-product-card',
  imports: [MatAnchor, MatIcon],
  template: `
   <div class="relative bg-white rounded-lg shadow-md p-4 overflow-hidden flex flex-col h-full">
    <img [src]="product().imageUrl" class="w-full h-[300px] object-cover rounded-t-lg mb-4" alt="{{ product().name }}" />
   <ng-content/>
      <div class="flex-1 flex flex-col justify-between">
        <h3 class="text-lg font-semibold text-gray-900 mb-2 leading-tight">{{ product().name }}</h3>
        <p class="text-gray-600 text-sm mb-2">{{ product().description }}</p> 
      </div>
      <div class="mt-4 flex items-center justify-between">
        <span class="text-sm font-medium" >{{product().inStock ? 'In Stock' : 'Out of Stock'}}</span>
      </div>
      <div class="mt-2 flex items-center justify-between">
        <span class="text-lg font-bold text-gray-900">\$ {{product().price}}</span>
        <button matButton="filled" class="flex items-center gap-1" [disabled]="!product().inStock"  (click)="store.addToCart(product())">
        <mat-icon>shopping_cart</mat-icon>  
        Add to Cart</button>
      </div>
      </div> `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();
  addToCart = output<Product>();
  store = inject(productStore)
}
