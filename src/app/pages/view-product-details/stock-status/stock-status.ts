import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-stock-status',
  imports: [MatIcon],
  template: `@if(inStockStatus()) {
    <div class="flex items-center gap-2 py-1 rounded-lg bg-gray-300 w-fit px-2 mb-4">
      <mat-icon class="text-success text-xs">check_circle</mat-icon>
      <span class="text-success text-xs">In Stock</span>
    </div>
    
  } @else {
      <div class="flex items-center gap-2 py-1 rounded-lg bg-red-500 w-fit px-2 mb-4">
            <mat-icon class="text-white">highlight_off</mat-icon>  
            <span class="text-white">Out of Stock</span>
      </div>
  }`,
  styles: ``,
})

export class StockStatus {
  inStockStatus = input.required<boolean>();
}
