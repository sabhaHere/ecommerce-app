import { Component } from '@angular/core';
import { ViewPanel } from "../../../directives/view-panel";
import { MatIcon } from "@angular/material/icon";
import {MatRadioModule} from '@angular/material/radio';

@Component({
  selector: 'app-payment-form',
  imports: [ViewPanel, MatIcon,MatRadioModule],
  template: `<div appViewPanel>
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-2"> 
        <mat-icon>Payment</mat-icon>
        Payment Options
      </h2>
      <div>
        <mat-radio-group [value]="'cod'">
          <mat-radio-button>Cash on Delivery</mat-radio-button>
        </mat-radio-group>
      </div>
  </div>  `,
  styles: ``,
})
export class PaymentForm {}
