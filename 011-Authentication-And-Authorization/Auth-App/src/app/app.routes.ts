import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './auth/guards';
import { Admin, Home, Login, NoAccess } from './pages/pages';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'admin', component: Admin, canActivate: [authGuard, adminGuard] },
  { path: 'no-access', component: NoAccess },
];
