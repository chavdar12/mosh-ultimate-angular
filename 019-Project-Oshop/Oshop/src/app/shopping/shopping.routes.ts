import { Routes } from '@angular/router';
import { authGuard } from '../shared/guards';
import { CheckOut } from './check-out';
import { MyOrders } from './my-orders';
import { OrderSuccess } from './order-success';
import { ShoppingCart } from './shopping-cart';

export const SHOPPING_ROUTES: Routes = [
  { path: 'shopping-cart', component: ShoppingCart },
  { path: 'check-out', component: CheckOut, canActivate: [authGuard] },
  { path: 'order-success/:id', component: OrderSuccess, canActivate: [authGuard] },
  { path: 'my/orders', component: MyOrders, canActivate: [authGuard] },
];
