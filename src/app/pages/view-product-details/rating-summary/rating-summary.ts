import { Component, computed, input } from '@angular/core';
import { Product } from '../../../models/products';
import { StarRating } from "../../../components/star-rating/star-rating";

@Component({
  selector: 'app-rating-summary',
  imports: [StarRating],
  template: `<div class="flex itemns-center gap-8 p-4 bg-gray-50 rounded-lg">
    <div class="flex flex-col items-center w-1/2">
      <div class="text-3xl font-bold text-gray-900 mb-2">{{item().rating.toFixed(1)}}</div>
      <div class="flex items-center mb-2"><app-star-rating [rating]="item().rating"></app-star-rating></div>
      <div class="text-sm text-gray-500">Based On {{totalReviews()}} Reviews</div>
    </div>
    
    <div class="flex flex-col gap-2 w-1/2">
      @for(breakdown of ratingBreakdown();track breakdown.stars){
        <div class="flex items-center gap-2">
          <span class="text-gray-900">{{breakdown.stars}} *</span>
          <div class="flex-1 h-2 bg-gray-300 rounded-full overflow-hidden">
            <div class="h-full bg-yellow-400" [style.width.%]="breakdown.percentage"></div>
          </div>
          <span class="w-8 text-gray-900">{{breakdown.count}}</span>
        </div>
      }
    </div>
  </div>`,
  styles: ``,
})
export class RatingSummary {
  item = input.required<Product>();

  totalReviews = computed(() => this.item().reviews.length);

  ratingBreakdown = computed(() => { 
    const reviews = this.item().reviews;
    const total = reviews.length;

    if(total === 0) return [5,4,3,2,1].map((stars) => ({stars,count:0,
      percentage:0}));

    const counts = [5,4,3,2,1].map((stars)=>{
    const count = reviews.filter((review) => review.rating === stars).length;
    return {stars,count,percentage: (count/total)*100};
        })
      return counts;
  })
 
}
