import { Component } from '@angular/core';
import { Carousel } from "./carousel/carousel";
import { CarouselSlide } from '../../models/carouselSlide';
import { TopCategories } from "./top-categories/top-categories";

@Component({
  selector: 'app-home',
  imports: [Carousel, TopCategories],
  template: `<app-carousel [slides]=images></app-carousel>
              <app-top-categories></app-top-categories>
  `,
  styles: ``,
})
export default class Home {

  
 images: CarouselSlide[] = [
   {
    id: 1,
    imageUrl:
      'image1.jpg',
    title: 'Crystal Clutch Collection',
    link: '/collections/crystal-clutches'
  },
  {
    id: 2,
    imageUrl:
      'image3.jpg',
    title: 'Crystal Evening Bags',
    link: '/collections/evening-bags',
  },
  {
    id: 3,
    imageUrl:
      'image4.jpg',
    title: 'Pearl & Crystal Bags',
    link: '/collections/crystal-bags'
  },
  {
    id: 4,
    imageUrl:
      'image 5.jpg',
    title: 'Evening Glamour',
    link: '/collections/evening-bags'
  },
  {
    id: 4,
    imageUrl:
      'image6.jpg',
    title: 'Evening Glamour',
    link: '/collections/evening-bags'
  }
];
}
