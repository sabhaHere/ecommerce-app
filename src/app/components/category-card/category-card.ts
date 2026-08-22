import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/category';

@Component({
  selector: 'app-product-categories',
  imports: [RouterLink],
  template: `
    <a class="category-card" [routerLink]="['/products', categoryItem().id]">
      <img
        class="category-card__image"
        [src]="categoryItem().imageUrl"
        [alt]="categoryItem().name"
        [style.view-transition-name]="'category-image-' + categoryItem().id"
      />

      <!-- <div class="category-card__overlay">
        <span class="category-card__name">{{ categoryItem().name }}</span>
      </div> -->

      <div class="category-card__hover">
        <span class="category-card__hover-name">{{ categoryItem().name }}</span>
        <span class="category-card__cta">Show More</span>
      </div>
    </a>
  `,
  styles: `
    .category-card {
      position: relative;
      aspect-ratio: 1 / 1;
      overflow: hidden;
      cursor: pointer;
      display: block;
      text-decoration: none;
    }

    .category-card__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }

    .category-card:hover .category-card__image {
      transform: scale(1.06);
    }

    .category-card__overlay {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 16px 14px;
      background: rgba(0, 0, 0, 0.55);
      transition: opacity 0.2s ease;
    }

    .category-card:hover .category-card__overlay {
      opacity: 0;
    }

    .category-card__name {
      font-size: 1.125rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ffffff;
    }

    .category-card__hover {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      background: rgba(0, 0, 0, 0.55);
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .category-card:hover .category-card__hover {
      opacity: 1;
    }

    .category-card__hover-name {
      font-size: 1.125rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ffffff;
    }

    .category-card__cta {
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #ffffff;
      border: 1px solid #ffffff;
      padding: 8px 20px;
      border-radius: 999px;
    }
  `,
})
export class ProductCategories {
  categoryItem = input.required<Category>();
}