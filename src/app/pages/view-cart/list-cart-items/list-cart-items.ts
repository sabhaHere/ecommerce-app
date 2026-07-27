import { Component, inject } from '@angular/core';
import { ViewPanel } from '../../../directives/view-panel';
import { productStore } from '../../../product.store';
import { ShowCartItem } from '../show-cart-item/show-cart-item';


@Component({
  selector: 'app-list-cart-items',
  imports: [ViewPanel,ShowCartItem],
  template: `
  <div appViewPanel>
    <h2 class="text-xl text-gray-600 font-bold py-2"> {{store.cartItemCount()}} cart items </h2>
    <div class="flex flex-col gap-6 mt-2">
      @for(item of store.cartItems();track item.product.id){
         <app-show-cart-item [product]="item"></app-show-cart-item>
      }

    </div>
  </div>
  `,
  styles: ``,
})
export class ListCartItems {
  store = inject(productStore)
}
