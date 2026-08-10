import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../../models/products';
import { ViewPanel } from "../../../directives/view-panel";
import { RatingSummary } from "../rating-summary/rating-summary";
import { ViewReviewItem } from '../view-review-item/view-review-item';
import { MatButton } from '@angular/material/button';
import { productStore } from '../../../product.store';
import { WriteReview } from '../write-review/write-review';

@Component({
  selector: 'app-view-reviews',
  imports: [ViewPanel, RatingSummary,ViewReviewItem,MatButton,WriteReview],
  template: `<div appViewPanel>
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Reviews</h3>
      @if(store.user()){
          <button matButton="filled" class="text-sm text-gray-600" (click)="store.showWriteReview()">Write a Review</button>
      }
     
      <!-- <span class="text-sm text-gray-600">{{product().reviewCount}} reviews</span> -->
    </div>
    @if(store.writeReview()){
      <div class="flex flex-col gap-4 mb-4">
        <app-write-review ></app-write-review>
      </div>
    }
    <app-rating-summary [item]="product()"></app-rating-summary>

    <div class="flex flex-col gap-6 mt-4">
          @for(review of sortedReviews();track review.id){
              <app-view-review-item [itemReview]="review"></app-view-review-item>
          }
    </div>
  </div>`,
  styles: ``,
})
export class ViewReviews {
  product = input.required<Product>();
  store = inject(productStore);
  sortedReviews = computed(() => {
    return [...this.product().reviews].sort((a,b)=>b.reviewDate.getTime() - a.reviewDate.getTime())
  })
}
