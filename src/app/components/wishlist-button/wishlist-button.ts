import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/products';
import { productStore } from '../../product.store';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-wishlist-button',
  imports: [MatIcon],
  template: ` <button class="z-10 w-8 h-8 rounded-sm bg-white-20 shadow-sm flex items-center 
      justify-center transition-all duration-200 hover:shadow-lg hover:scale-110"
      [class]= "isInWishlist()? '!text-red-500':'!text-gray-400'"
      matIconButton (click)="addtoWishlist(product())">
      <mat-icon>
        {{isInWishlist() ? 'favorite':'favorite_border'}}
      </mat-icon>
      </button> `,
  styles: ``,
})
export class WishlistButton {
product = input.required<Product>();
  store = inject(productStore)
   isInWishlist = computed(()=>this.store.wishListItems().find((item)=>item.id === this.product().id))
 
  addtoWishlist(product:Product){
    if(this.isInWishlist()) {
      this.store.removeWishlist(product)

    }
    else{
      this.store.addToWishlist(product)
    }
  }
}
