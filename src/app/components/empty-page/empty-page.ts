import { Component, input } from '@angular/core';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-empty-page',
  template: 
  `
 <div class="p-4 text-gray-400 flex flex-col items-center justify-center py-12 text-center">
        <ng-content></ng-content>
       
  </div>
  `,
  styles: ``,
})
export class EmptyPage {
  icon = input<string>('')
}
