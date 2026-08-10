import { Component, input } from '@angular/core';
import { userReview } from '../../../models/user-reviews';
import { ViewPanel } from "../../../directives/view-panel";
import { StarRating } from '../../../components/star-rating/star-rating';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-view-review-item',
  imports: [ViewPanel, StarRating,DatePipe],
  template: `
  <div  appViewPanel>
    <div class="flex items-start gap-6">
      <img [src]="itemReview().userImageUrl" [alt]="itemReview().userName" class="w-12 h-12 rounded-full object-cover">
     
      <div>
        <div class="flex items-center gap-4 mb-1">
          <span class="font-semibold text-gray-900">{{itemReview().userName}}</span>
        </div>
       
        <div class="flex gap-2 mb-1">
           <app-star-rating [rating]="itemReview().rating"></app-star-rating>
           <div class="text-sm text-gray-500">{{itemReview().reviewDate | date:'MMM d,yyyy'}}</div>
        </div>
        <span class="text-base text-gray-800 font-bold mb-1">{{itemReview().Title}}</span>
        <p class="text-sm text-gray-700">{{itemReview().comments}}</p>  
      </div>
       </div> 
  </div>
 `,
  styles: ``,
})
export class ViewReviewItem {
  itemReview = input.required<userReview>();
  
}
