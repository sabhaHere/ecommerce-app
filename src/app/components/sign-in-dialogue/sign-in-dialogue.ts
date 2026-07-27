import { Component, inject, signal } from '@angular/core';
import { MatButton, MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import {MAT_DIALOG_DATA, MatDialog, MatDialogClose, MatDialogRef} from "@angular/material/dialog"
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field'
import { MatInput } from '@angular/material/input'
import { productStore } from '../../product.store';
import { signInParams } from '../../models/user';
import { SignUpDialogue } from '../sign-up-dialogue/sign-up-dialogue';

@Component({
  selector: 'app-sign-in-dialogue',
  imports: [MatIconButton, MatIcon,MatButton, MatDialogClose, MatFormField, MatPrefix, MatSuffix,MatInput,ReactiveFormsModule],
  template: `<div class="p-6 max-w-[400px] flex flex-col">
        <div class="flex justify-between">
          <div class="mb-4">
            <h2 class="font-bold text-2xl mb-2">Sign In</h2>
            <p class="text-sm text-gray-400"> Sign In to your account to continue shopping</p>
          </div>
          <button tabindex="-1" matIconButton class="-mt-2 -mr-2" mat-dialog-close>
            <mat-icon>close</mat-icon>
          </button>
        </div>
        <form [formGroup]="signInForm" (ngSubmit)="signIn()">
          <mat-form-field class="w-full mb-6">
            <input matInput formControlName="email" type="email" placeholder="Enter Your Email"> 
            <mat-icon matPrefix>email</mat-icon>
          </mat-form-field>
           <mat-form-field class="w-full mb-6">
            <input matInput formControlName="password" 
            [type]="passwordVisible() ? 'text':'password'"
            placeholder="Enter Your Email"> 
            <mat-icon matPrefix>lock</mat-icon>
       
          <button matIconButton matSuffix type="button" class="mr-2"
           (click)="passwordVisible.set(!passwordVisible())">
           <mat-icon [fontIcon]="passwordVisible()? 'visibility_off':'visibility'"></mat-icon>
           </button>
        </mat-form-field>
        <button type="submit" matButton="filled" class="w-full"> Sign In</button>
        </form>

        <p class="text-sm text-gray-400 mt-5 text-center">
          Don't have an Account ? 
          <a class="text-blue-600 cursor-pointed" (click)="openSignUpDialogue()">Sign Up</a>
        </p>
  </div> `,
  styles: ``,
})
export class SignInDialogue {
  store = inject(productStore)
  fb = inject(NonNullableFormBuilder);
  passwordVisible = signal(false)
  dialogRef = inject(MatDialogRef)
  matDialogue = inject(MatDialog)

  data = inject<{checkout:boolean}>(MAT_DIALOG_DATA)

  signInForm = this.fb.group({
    email:['saba@gmail.com',Validators.required],
    password:['test124',Validators.required]
  })

  signIn(){
    if(!this.signInForm.valid){
      this.signInForm.markAllAsTouched()
      return
    }

    const {email, password} = this.signInForm.value
    this.store.signIn({email,password,checkout:this.data?.checkout,dialogId:this.dialogRef.id} as signInParams)
  }

  openSignUpDialogue(){
    this.dialogRef.close()
    this.matDialogue.open(SignUpDialogue,{
      disableClose:true,
      data:{
        checkout:this.data?.checkout
      }
    })
  }
}
