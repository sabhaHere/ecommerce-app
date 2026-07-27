import { Component, inject } from '@angular/core';
import { ViewPanel } from '../../directives/view-panel';
import { MatIcon } from "@angular/material/icon";
import { productStore } from '../../product.store';
import { MatAnchor } from "@angular/material/button";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-tease-wishlist',
  imports: [ViewPanel, MatIcon, MatAnchor, RouterLink],
  template:`
  <div appViewPanel class="flex align-items-center justify-between">
    <div class="flex items-center justify-center p-2 gap-2">
      <mat-icon class="!text-red-800">favorite</mat-icon>
      <div>
          <h2 class="text-gray-300 font-semibold text-xl p-2">Wishlist {{store.wishListCount()}}</h2>
          <p class="text-gray-400 text-md">You Have {{store.wishListCount()}} items saved for later </p>
      </div>
    </div>

     <div class="flex items-center justify-center p-2 gap-2">
      <button matButton routerLink="/wishlist">
          <mat-icon>favorite</mat-icon> View Wishlist
      </button>
      <button matButton="filled" (click)="store.addAllToCartFromWishlist()">
          <mat-icon>shopping_cart</mat-icon> Add All To Cart
      </button>
     </div>
  </div>
  `,
  styles: ``,
})
export class TeaseWishlist {
store = inject(productStore)
}
