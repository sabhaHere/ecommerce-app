import { Directive } from '@angular/core';

@Directive({
  selector: '[appViewPanel]',
  host:{
    class:'border border-gray-200 py-4 px-4 rounded-lg bg-white'
  }
})
export class ViewPanel {
  constructor() {}
}
