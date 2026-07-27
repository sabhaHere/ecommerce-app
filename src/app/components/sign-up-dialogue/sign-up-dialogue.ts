import { Component, inject, signal } from '@angular/core';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field'
import { MatInput } from '@angular/material/input'
import { MatButton, MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import {MAT_DIALOG_DATA, MatDialog, MatDialogClose, MatDialogRef} from "@angular/material/dialog"
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { productStore } from '../../product.store';
import { signUpParams } from '../../models/user';
import { SignInDialogue } from '../sign-in-dialogue/sign-in-dialogue';

@Component({
  selector: 'app-sign-up-dialogue',
   imports: [MatIconButton, MatIcon,MatButton, MatDialogClose, MatFormField, MatPrefix, MatSuffix,MatInput,ReactiveFormsModule],
  template: `<div class="p-6 max-w-[400px] flex flex-col">
        <div class="flex justify-between">
          <div class="mb-4">
            <h2 class="font-bold text-2xl mb-2">Sign Up</h2>
            <p class="text-sm text-gray-400"> Create your account to continue shopping</p>
          </div>
          <button tabindex="-1" matIconButton class="-mt-2 -mr-2" mat-dialog-close>
            <mat-icon>close</mat-icon>
          </button>
        </div>
        <form [formGroup]="signUpForm" (ngSubmit)="signUp()">
           <mat-form-field class="w-full mb-6">
            <input matInput formControlName="name" type="email" placeholder="Enter Your UserName"> 
            <mat-icon matPrefix>User Name</mat-icon>
          </mat-form-field>
          <mat-form-field class="w-full mb-6">
            <input matInput formControlName="email" type="email" placeholder="Enter Your Email"> 
            <mat-icon matPrefix>email</mat-icon>
          </mat-form-field>
           <mat-form-field class="w-full mb-6">
            <input matInput formControlName="password" 
            [type]="passwordVisible() ? 'text':'password'"
            placeholder="Enter Your Password"> 
                <mat-icon matPrefix>lock</mat-icon>
       
                <button matIconButton matSuffix type="button" class="mr-2"
                (click)="passwordVisible.set(!passwordVisible())">
                <mat-icon [fontIcon]="passwordVisible()? 'visibility_off':'visibility'"></mat-icon>
                </button>
          </mat-form-field>
            <mat-form-field class="w-full mb-6">
            <input matInput formControlName="confirmPassword" 
            [type]="passwordVisible() ? 'text':'password'"
            placeholder="Enter Your Email"> 
            <mat-icon matPrefix>lock</mat-icon>

        </mat-form-field>
        <button type="submit" matButton="filled" class="w-full">
          Create Account
      </button>
        </form>

        <p class="text-sm text-gray-400 mt-5 text-center">
          already have an Account ? 
          <a class="text-blue-600 cursor-pointed" (click)="openSignInDialogue()">Sign Up</a>
        </p>
  </div> `,
  styles: ``,
})
export class SignUpDialogue {
  store = inject(productStore)
  fb = inject(NonNullableFormBuilder)
  matDialog = inject(MatDialog);
  dialogRef = inject(MatDialogRef)
  data = inject<{checkout:boolean}>(MAT_DIALOG_DATA)
  passwordVisible = signal(false)


  signUpForm = this.fb.group({
    name:['sabahiya',Validators.required],
     email:['saba@gmail.com',Validators.required],
    password:['test124',Validators.required],
    confirmPassword:['test124',Validators.required]
  })
  signUp(){
    if(this.signUpForm.valid){
      this.signUpForm.markAllAsTouched();
      return
    }
    const {name,email,password} = this.signUpForm.value;
     this.store.signIn({email,name,password,checkout:this.data?.checkout,dialogId:this.dialogRef.id} as signUpParams)
  }
  openSignInDialogue(){
    this.dialogRef.close();
    this.matDialog.open(SignInDialogue,{
      disableClose:true,
      data:{
        checkout:this.data?.checkout
      }
    })
  }
}
