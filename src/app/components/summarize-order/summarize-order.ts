import { Component, computed, inject } from '@angular/core';
import { productStore } from '../../product.store';
import { ViewPanel } from '../../directives/view-panel';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel],
  template: `<div appViewPanel>
    <h2 class="text-2xl font-bold mb-4">Order Summary</h2>
    <div class="space-y-2 border-b pb-4">
      <ng-content select="[checkoutItems]"/>

    </div>
    <div class="space-y-3 text-lg pt-4 border-t">
      <div class="flex justify-between">
        <span class="text-lg font-bold"> Sub Total</span>
        <span class="text-lg font semi-bold">\${{subTotal()}}</span>
       
      </div>
      <div class="flex justify-between">
        <span class="text-lg font-bold text-gray-500"> Tax</span>
        <span class="text-lg font-semibold  text-gray-500">\$ {{tax()}}</span>
       
      </div>
      <div class="flex justify-between border-t mt-2 p-2 ">
        <span class="text-lg font-bold"> Grand Total</span>
        <span class="text-xl font-bold"> \$ {{total()}}</span>
       
      </div>
      <ng-content [select] ="actionButtons"></ng-content>
    </div>
  </div> `,
  styles: ``,
})
export class SummarizeOrder {
  store = inject(productStore)
  subTotal = computed(()=>
 Math.round (this.store.cartItems().reduce((acc,item)=>
   acc + item.product.price * item.quantity,0
  ))
  )

  tax = computed(()=> Math.round(0.05 * this.subTotal()));
  total = computed(()=>Math.round(this.subTotal() - this.tax()))

}
