import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/products';
import { ProductCard } from '../../components/product-card/product-card';
import {MatSidenavContainer, MatSidenavContent, MatSidenav} from "@angular/material/sidenav";
import { MatNavList ,MatListItem} from "@angular/material/list";
import {RouterLink} from "@angular/router";
import { TitleCasePipe } from '@angular/common';
import { productStore } from '../../product.store';
import { WishlistButton } from "../../components/wishlist-button/wishlist-button";

@Component({
  selector: 'app-product-grid',
  imports: [ProductCard, MatSidenavContainer, MatSidenavContent, MatSidenav, MatNavList, MatListItem, RouterLink, TitleCasePipe, WishlistButton],
  template: ` 
  <mat-sidenav-container class="h-full">
    <mat-sidenav mode="side" opened class="w-[250px] bg-white p-4">
      <div class="p-6">
        <h3 class="text-lg font-semibold text-gray-900">Categories</h3>
        <mat-nav-list>
      @for(cat of categories();track cat){
        <mat-list-item class="my-2" [routerLink]="['/products', cat]" [activated]="cat === category()" >
            <span matListItemTitle [class]="category() === cat ? 'text-white font-bold' : ''">{{ cat | titlecase}}</span>
        </mat-list-item>
      }
        </mat-nav-list>
      </div>
    </mat-sidenav>
    <mat-sidenav-content class="bg-gray-100 p-4 h-full">
      <div class="">
        @if (selectedCategory(); as categoryItem) {
          <img
            class="mb-4 h-32 w-full object-cover rounded-lg"
            [src]="categoryItem.imageUrl"
            [alt]="categoryItem.name"
            [style.view-transition-name]="'category-image-' + categoryItem.id"
          />
        }
        <h2 class="text-2xl font-bold mb-1 capitalize">{{ category() }}</h2>
        <p class="text-gray-600 mb-4">{{store.filteredProducts().length}} products found</p>
        <div div class="responsive-grid">
          @for(product of store.filteredProducts();track product.id){
            <app-product-card [product]="product" (addToCart)="addToCartClicked($event)">
               <app-wishlist-button class="!absolute top-6 right-6" [product]="product" [style.view-transition-name]="'wishlist-button-' + product.id"></app-wishlist-button>
            </app-product-card>
          }
        </div>
      </div>
    </mat-sidenav-content>
  </mat-sidenav-container>
    `,
  styles: ``,
})
export default class ProductGrid {

category = input<string>('all');
categories = signal<string[]>(['all','tops','dresses','bottoms','shoes','accessories']);
store = inject(productStore)
selectedCategory = computed(() =>
  this.store.categories().find(categoryItem => categoryItem.id === this.category())
);

constructor(){
  this.store.setCategory(this.category)
}
 

addToCartClicked(product: Product) {
  console.log('Add to Cart clicked for product:', product);
}

}
