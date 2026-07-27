import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions'; 
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, HeaderActions],
  template: `<mat-toolbar class="w-full elevated py-2">
    <div class="max-w-[1200px] w-full mx-auto flex justify-between items-center">
      <span class="text-xl font-bold"> Zaba Store</span>
      <app-header-actions></app-header-actions>
    </div>
   
  </mat-toolbar> `,
  styles: ``,
})
export class Header {}
