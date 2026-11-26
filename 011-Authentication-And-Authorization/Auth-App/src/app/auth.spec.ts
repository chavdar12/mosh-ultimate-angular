import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { firstValueFrom } from 'rxjs';
import { routes } from './app.routes';
import { authInterceptor } from './auth/auth.interceptor';
import { AuthService } from './auth/auth.service';
import { fakeBackendInterceptor } from './auth/fake-backend.interceptor';
import { createToken, decodeToken, isExpired } from './auth/jwt';

describe('Authentication and authorization', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptors([authInterceptor, fakeBackendInterceptor])),
      ],
    });
  });

  it('round-trips and expires JWT payloads', () => {
    const token = createToken({ name: 'A', admin: false, exp: 100 });
    expect(decodeToken(token)).toEqual({ name: 'A', admin: false, exp: 100 });
    expect(isExpired(decodeToken(token)!, 101_000)).toBe(true);
    expect(decodeToken('garbage')).toBeNull();
  });

  it('logs in, stores the token and logs out', async () => {
    const auth = TestBed.inject(AuthService);
    expect(await firstValueFrom(auth.login({ email: 'user@domain.com', password: 'wrong' }))).toBe(
      false,
    );
    expect(await firstValueFrom(auth.login({ email: 'user@domain.com', password: '1234' }))).toBe(
      true,
    );
    expect(auth.currentUser()!.name).toBe('Regular User');
    expect(localStorage.getItem('token')).toBe(auth.token);
    auth.logout();
    expect(auth.isLoggedIn()).toBe(false);
  });

  it('guards admin: anonymous to login, non-admin to no-access, admin sees orders', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(harness.routeNativeElement!.querySelector('button')!.textContent).toBe('Login');

    const auth = TestBed.inject(AuthService);
    await firstValueFrom(auth.login({ email: 'user@domain.com', password: '1234' }));
    await harness.navigateByUrl('/admin');
    expect(harness.routeNativeElement!.textContent).toContain('Access Denied');

    await firstValueFrom(auth.login({ email: 'mosh@domain.com', password: '1234' }));
    await harness.navigateByUrl('/admin');
    harness.detectChanges();
    expect(harness.routeNativeElement!.querySelectorAll('.order').length).toBe(3);
  });
});
