import { Routes } from '@angular/router';
import { Login } from './core/login';
import { Products } from './shopping/products';

export const routes: Routes = [
  { path: '', component: Products, pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
  {
    path: '',
    loadChildren: () => import('./shopping/shopping.routes').then((m) => m.SHOPPING_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
