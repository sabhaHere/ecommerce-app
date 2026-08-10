import { Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-star-rating',
  imports: [MatIcon],
  template: `<div class="flex gap-1">
    <div class="flex item-center mr-2">
      @for(star of starArray();track $index){
          <mat-icon [class]="star ? '!text-yellow-500' : '!text-gray-300'" [inline]="true">star</mat-icon> 
      } 
    </div>
   <span class="text-gray-600 text-sm">
    <ng-content></ng-content>
   </span>
  </div>`,
  styles: ``,
})
export class StarRating {
  rating = input.required<number>();
  starArray = computed(()=>{
    const fullStars = Math.floor(this.rating());
    return Array(5).fill(false).map((_, i) => i < fullStars);
  });
}
