import { Component, inject } from '@angular/core';
import { BackButton } from "../../components/back-button/back-button";
import { productStore } from '../../product.store';
import { ProductCard } from "../../components/product-card/product-card";
import { MatIcon } from "@angular/material/icon";
import { Product } from '../../models/products';
import { MatAnchor } from "@angular/material/button";
import { EmptyPage } from "../../components/empty-page/empty-page";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-wishlist',
  imports: [BackButton, ProductCard, MatIcon, MatAnchor, EmptyPage, RouterLink],
  template: ` 
  <div class="mx-auto max-w-[1200px] py-6 px-6">
        <app-back-button navigateTo="/products/all">Continue Shopping</app-back-button>
      @if(!store.wishListItems().length){
          <app-empty-page>
            <div class="px-4 py-4 w-16 h-16  flex items-center justify-center">
              <mat-icon class="text-gray-500 ">favorite_border</mat-icon>
            </div>
            <h1 class="text-gary-400 text-xl font-bold mb-8 ">No Items Found</h1>
            <button matButton="filled" routerLink="/products/all">Continue Shopping</button>
          </app-empty-page>
            
      }
      @else {
          <div class="flex justify-between p-6">
            <h1 class="text-gray-400 text-2xl font-bold">My WishList </h1>
            <span class="text-gray-500 text-lg">{{store.wishListItems().length}} items</span>
          </div>
          <div class="responsive-grid">
            @for(item of store.wishListItems();track item.id){
                <app-product-card [product]="item">
                  <button class="!absolute right-6 top-6 bg-white z-10 w-8 h-8 rounded-sm bg-white-20 shadow-sm flex items-center 
                    justify-center transition-all duration-200 hover:shadow-lg hover:scale-110"
                    matIconButton (click)="removeFromWishList(item)">
                      <mat-icon>
                          delete
                      </mat-icon>
                  </button> 
                </app-product-card>
            }
          </div>
          <div class="mt-4 flex justify-center">
            <button matButton="outlined" class="danger" (click)="store.clearWishList()">
              Clear Wishlist
            </button>

          </div>
           
      }
  </div>
  `,
  styles: ``,
})
export default class Wishlist {
  store = inject(productStore);

  removeFromWishList(product:Product){
    this.store.removeWishlist(product)
  }
}
