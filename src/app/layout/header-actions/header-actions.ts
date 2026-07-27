import { Component, inject } from '@angular/core';
import {MatButton,MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import { MatBadge } from '@angular/material/badge'
import { productStore } from '../../product.store';
import {MatMenu,MatMenuItem, MatMenuTrigger} from '@angular/material/menu'
import { MatDivider } from "@angular/material/divider";
import { MatDialog } from '@angular/material/dialog';
import { SignInDialogue } from '../../components/sign-in-dialogue/sign-in-dialogue';
import { SignUpDialogue } from '../../components/sign-up-dialogue/sign-up-dialogue';

@Component({
  selector: 'app-header-actions',
  imports: [MatButton, MatIconButton, MatIcon, RouterLink, MatBadge, MatMenu, MatMenuItem, MatMenuTrigger, MatDivider],
  template: ` 
  <div class="flex items-center gap-2">
    <button matIconButton routerLink="/wishlist" [matBadge]="store.wishListCount()" [matBadgeHidden]="store.wishListCount() === 0">
      <mat-icon>favorite</mat-icon>
    </button>
    <button matIconButton routerLink="/view-cart" [matBadge]="store.cartItemCount()" [matBadgeHidden]="store.cartItemCount() === 0">
      <mat-icon>shopping_cart</mat-icon>
    </button> 
    @if(store.user();as user){
      <button matIconButton [matMenuTriggerFor] ="userMenu">
        <img src="https://ui-avatars.com/api/?name=John+Doe" [alt]="user.name" class="w-8 h-8 rounded-full"/>
      </button>
      <mat-menu #userMenu="matMenu" xPosition="before">
        <div class="flex flex-col px-3 min-w-[200px]">
          <span class="text-sm font-medium">{{user.name}}</span>
          <span class="text-sm font-medium">{{user.email}}</span>
        </div>
     
      <mat-divider></mat-divider>
      <button class="!min-h-[32px]" mat-menu-item (click)="store.signOut()">
        <mat-icon>logout</mat-icon>
        Sign Out
      </button>
       </mat-menu>
      
    }
    @else {
          <button matButton (click)="openSignIn()">
            Sign In
          </button>
          <button matButton="filled" (click)="openSignUp()">
            Sign Up
          </button>
    }
   
  </div> `,
  styles: ``,
})
export class HeaderActions {
  matDialog = inject(MatDialog)
  store = inject(productStore)

  openSignIn(){
    this.matDialog.open(SignInDialogue,{
      disableClose:true
    })
  }
    openSignUp(){
    this.matDialog.open(SignUpDialogue,{
      disableClose:true
    })
  }
}
