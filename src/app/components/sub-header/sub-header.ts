import { Component, input } from '@angular/core';

@Component({
  selector: 'app-sub-header',
  imports: [],
  template: `
    <div class="px-24 py-6">
      <h2 class="text-4xl font-bold text-gray-100 ">{{ header() }}</h2>
    </div>
  `,
  styles: `



  `,
})
export class SubHeader {
  header = input.required<string>();
}
