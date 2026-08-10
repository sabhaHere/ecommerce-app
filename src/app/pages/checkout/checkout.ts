import { Component, inject } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { ShippingForm } from "./shipping-form/shipping-form";
import { PaymentForm } from "./payment-form/payment-form";
import { SummarizeOrder } from "../../components/summarize-order/summarize-order";
import { productStore } from '../../product.store';
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-checkout',
  imports: [BackButton, ShippingForm, PaymentForm, SummarizeOrder, MatAnchor],
  template: `<div class="max-w-[1200px] mx-auto py-4">
  <app-back-button class="mb-4" navigateTo="/view-cart">Back to Cart</app-back-button>
  <div class="py-4">

 <h1 class="font-bold text-xl">Checkout Page</h1>
  <span class="mb-2 text-gray-600">Welcome to the checkout page. Please review your order and proceed to payment.</span>
  </div>
 
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
    <div class="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col gap-6">
        
        <app-shipping-form></app-shipping-form>
       <app-payment-form></app-payment-form>
    </div>
    <div class="col-span-1 md:col-span-2 lg:col-span-2">
     <app-summarize-order>
      <ng-container checkoutItems>
        @for(item of store.cartItems();track item.product.id){
          <div class="text-sm flex justify-between">
            <span>{{item.product.name}} * {{item.quantity}}</span>
            <span>\${{item.product.price * item.quantity}}</span>

          </div>
        }
      </ng-container>
      <ng-container actionButtons>
        <button 
        matButton="filled"
        class="w-full mt-4 py-3"
        [disabled]="store.loading()"
        (click)="store.placeOrder()"
        >
          {{store.loading() ? "Processsing":"Place Order"}}
        </button>
      </ng-container>
     </app-summarize-order>
     
    </div>
  </div>
</div>`,
  styles: ``,
})
export default class Checkout {
  store = inject(productStore)
  
}
