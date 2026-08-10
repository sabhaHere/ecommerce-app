import { Component, inject, input, signal } from '@angular/core';
import { Product } from '../../../models/products';
import { TitleCasePipe } from '@angular/common';
import { StockStatus } from "../stock-status/stock-status";
import { QuantitySelector } from "../../../components/quantity-selector/quantity-selector";
import { productStore } from '../../../product.store';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { TeaseWishlist } from "../../../components/tease-wishlist/tease-wishlist";
import { WishlistButton } from '../../../components/wishlist-button/wishlist-button';
import { StarRating } from "../../../components/star-rating/star-rating";

@Component({
  selector: 'app-product-info',
  imports: [TitleCasePipe, StockStatus, QuantitySelector, MatIcon, MatButton, WishlistButton, StarRating],
  template: `<div class= "text-xs rounded-lg bg-gray-100 p-2 w-fit mb-2">
           {{products().category | titlecase}}
            </div>
        <h2 class="text-2xl font-bold mb-4">{{products().name}}</h2>
        <app-star-rating [rating]="products().rating">
          {{products().reviews}} reviews
        </app-star-rating>
        <span class="text-lg font-bold text-gray-900 mb-4 block">\$ {{products().price}}</span>
        <app-stock-status [inStockStatus]="products().inStock"></app-stock-status>
        <p class="text-gray-600 mb-1 font-semibold">Description</p>
        <p class="text-gray-600 mb-4">{{products().description}}</p>
        <app-quantity-selector [quantity]="quantity()" (outputQuantity)="quantity.set($event)"></app-quantity-selector>
         <div class="mt-2 flex items-center gap-4">
            <button matButton="filled" class="flex items-center gap-1" [disabled]="!products().inStock"  (click)="store.addToCart(products(),quantity())">
            <mat-icon>shopping_cart</mat-icon>  
            Add to Cart</button>

            <app-wishlist-button [product]="products()"></app-wishlist-button>
        </div>
        
        `
        ,
  styles: ``,
})
export class ProductInfo {
  store = inject(productStore);
  products = input.required<Product>();
  quantity = signal(1);
}
