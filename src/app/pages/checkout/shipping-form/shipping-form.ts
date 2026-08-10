import { Component, inject } from '@angular/core';
import { ViewPanel } from "../../../directives/view-panel";
import { MatIcon } from "@angular/material/icon";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField } from "@angular/material/form-field";
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-shipping-form',
  imports: [ViewPanel, MatIcon, ReactiveFormsModule, MatFormField,MatInput],
  template: `<div appViewPanel>
    <div class="flex gap-2 p-2">
       <mat-icon class="text-gray-400">local_shipping</mat-icon>
        <h2 class="text-2xl font-semibold">Shipping Information</h2>  
    </div>
    <div class="px-2 pb-4">
    <p class="text-gray-600">Please enter your shipping details below.</p> 
    </div>
          <form [formGroup]="shippingForm" class="grid grid-cols-1 lg:grid-cols-2 gap-4">

           <mat-form-field>
            <input matInput formControlName="name" type="text" placeholder="Enter Your Name"> 
            <mat-icon matPrefix>Name</mat-icon>
          </mat-form-field>
          <mat-form-field>
            <input matInput formControlName="email" type="email" placeholder="Enter Your Email"> 
            <mat-icon matPrefix>email</mat-icon>
          </mat-form-field>
          <mat-form-field >
            <input matInput formControlName="phone" type="tel" placeholder="Enter Your Phone Number"> 
            <mat-icon matPrefix>phone</mat-icon>
          </mat-form-field>
          <mat-form-field class="col-span-2">
            <input matInput formControlName="address" type="text" placeholder="Enter Your Address"> 
            <mat-icon matPrefix>home</mat-icon>
          </mat-form-field>
          <mat-form-field>
            <input matInput formControlName="city" type="text" placeholder="Enter Your City"> 
            <mat-icon matPrefix>location_city</mat-icon>
          </mat-form-field>
          <mat-form-field>
            <input matInput formControlName="state" type="text" placeholder="Enter Your State"> 
            <mat-icon matPrefix>location_on</mat-icon>
          </mat-form-field>
          <mat-form-field class="col-span-2">
            <input matInput formControlName="zipCode" type="text" placeholder="Enter Your ZIP Code"> 
            <mat-icon matPrefix>location_on</mat-icon>
          </mat-form-field>
        </form>




    <div> `,
  styles: ``,
})
export class ShippingForm {

  fb = inject(NonNullableFormBuilder);
  shippingForm = this.fb.group({
    name:['sabahiya',Validators.required],
    email:['sabahiya@example.com',Validators.required],
    phone:['1234567890',Validators.required],
    address:['123 Main St',Validators.required],
    city:['New York',Validators.required],
    state:['NY',Validators.required],
    zipCode:['10001',Validators.required],
  });

  
}
