import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/** Logged-in users only; others go to /login with a returnUrl. */
export const authGuard: CanActivateFn = (_route, state) =>
  inject(AuthService).isLoggedIn() ||
  inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });

/** Admins only; runs after authGuard. */
export const adminGuard: CanActivateFn = () =>
  inject(AuthService).currentUser()?.admin === true || inject(Router).createUrlTree(['/no-access']);
