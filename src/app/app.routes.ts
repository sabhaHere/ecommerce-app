import { Routes } from '@angular/router';

export const routes: Routes = [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/home/home'),
    },
    {
        path: 'products/:category',
        loadComponent:() =>import ('./pages/product-grid/product-grid'),
    },
    {
        path:'product/:productId',
        loadComponent:()=>import ('./pages/view-product-details/view-product-details'),
    },
    {
        path: 'wishlist',
        loadComponent:() =>import ('./pages/wishlist/wishlist'),
    },
    {
        path:'view-cart',
        loadComponent:() =>import('./pages/view-cart/view-cart')
    },
     {
        path:'checkout',
        loadComponent:() =>import('./pages/checkout/checkout')
    },
     {
        path:'order-success',
        loadComponent:() =>import('./pages/order-success/order-success')
    }
];
