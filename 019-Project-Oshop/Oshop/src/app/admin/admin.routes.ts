import { Routes } from '@angular/router';
import { adminGuard, authGuard } from '../shared/guards';
import { AdminOrders } from './admin-orders';
import { AdminProducts } from './admin-products';
import { ProductForm } from './product-form';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard, adminGuard],
    children: [
      { path: 'products/new', component: ProductForm },
      { path: 'products/:id', component: ProductForm },
      { path: 'products', component: AdminProducts },
      { path: 'orders', component: AdminOrders },
    ],
  },
];
