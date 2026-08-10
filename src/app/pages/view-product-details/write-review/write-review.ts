import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OptionItem } from '../../../models/option-item';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatInput } from "@angular/material/input";
import { MatAnchor } from "@angular/material/button";
import { productStore } from '../../../product.store';
import { ViewPanel } from '../../../directives/view-panel';

@Component({
  selector: 'app-write-review',
  imports: [ReactiveFormsModule, MatFormField, MatSelect, MatOption, MatLabel, MatInput, MatAnchor,ViewPanel],
  template: `<div appViewPanel>
    <h3 class="text-lg font-semibold text-gray-900">Write a Review</h3>
    <p class="text-sm text-gray-600 mb-4">Share your thoughts about this product.</p>
    <form class="flex flex-col gap-4" [formGroup]="reviewForm">

     <mat-form-field class="w-full mb-6">
      <mat-label>Title</mat-label>
        <input matInput formControlName="title" type="text" placeholder="Enter Title"> 
    </mat-form-field>

    <mat-form-field>
      <mat-select formControlName="rating">
         @for(option of ratingOptions();track option.value){
            <mat-option [value]="option.value">{{option.label}}</mat-option>
          }
      </mat-select>
    </mat-form-field>

    <mat-form-field class="col-span-2">
      <mat-label> Review</mat-label>
      <textarea placeholder="add your experience" formControlName="comments" matInput type="text" rows="4"></textarea>
    </mat-form-field>
      
     <div class="flex">
      <button matButton="filled" type="submit" [disabled]="store.loading()">
          {{store.loading() ? "Submitting Review":"Submit Review"}}
      </button>
      <button matButton="filled" type="button" [disabled]="store.loading()" (click)="store.hideWriteReview()">
         Cancel
      </button>
     </div>
    </form>
  </div>`,
  styles: ``,
})
export class WriteReview {
  fb  = inject(NonNullableFormBuilder);
  store = inject(productStore);

  ratingOptions = signal<OptionItem[]>([
    {label:'5 - Excellent',value:5},
    {label:'4 - Good',value:4},
    {label:'3 - Average',value:3},
    {label:'2 - Poor',value:2},
    {label:'1 - Terrible',value:1}
  ])

  reviewForm = this.fb.group({
    title: ['',Validators.required],
    rating: [5,Validators.required],
    comments: ['',Validators.required]
  })
}
