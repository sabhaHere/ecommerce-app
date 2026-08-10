import { Component, computed, inject, input } from '@angular/core';
import { CartItem } from '../../../models/cart';
import { QuantitySelector } from "../../../components/quantity-selector/quantity-selector";
import { productStore } from '../../../product.store';
import { MatIcon } from "@angular/material/icon";
import { MatIconButton } from "@angular/material/button";

@Component({
  selector: 'app-show-cart-item',
  imports: [QuantitySelector, MatIcon, MatIconButton],
  template: `
  <div class="grid grid-cols-3 grid-cols-[3fr_1fr_1fr]"> 
    <div class="flex items-center gap-4">
      <img [src]="product().product.imageUrl" class="w-24 h-24 rounded-lg object-cover" [style.view-transition-name]="'product-image-' + product().product.id"/>
      <div>
        <div class="text-gray-400 text-lg font-semibold tracking-wide">{{product().product.name}}</div>
        <div class="text-gray text-lg">\$ {{product().product.price}}</div>
      </div>
    </div>
    <app-quantity-selector [quantity]="product().quantity" (outputQuantity)="store.setItemQuantity({productId:product().product.id,quantity:$event})"></app-quantity-selector>

    <div class="flex flex-col items-end">
      <div class="text-right font-semibold text-lg">\$ {{total()}}</div>
      
      <div class="flex -me-3">
          <button matIconButton (click)="store.moveToWishlist(product().product)" 
           
          >

          <mat-icon [style.color]="isWishList() ? 'red' : ''">
               {{ isWishList() ? 'favorite' : 'favorite_border' }}
          </mat-icon>
          </button>
     
          <button matIconButton class="danger" (click)="store.removeFromWishList(product().product)">
            <mat-icon>delete</mat-icon>
        </button>
      </div>
     
    </div>
  </div> `,
  styles: ``,
})
export class ShowCartItem {
  product = input.required<CartItem>()
  store = inject(productStore)
  total = computed(()=>{
    return ( this.product().product.price * this.product().quantity).toFixed(2)
  })

  isWishList = computed(() => {
  return this.store.wishListItems().some(
    item => item.id === this.product().product.id
  );
});
}
