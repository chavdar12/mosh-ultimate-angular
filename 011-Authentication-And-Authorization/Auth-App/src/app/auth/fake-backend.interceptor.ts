import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { createToken, decodeToken, isExpired } from './jwt';

const USERS = [
  { email: 'mosh@domain.com', password: '1234', name: 'Mosh Hamedani', admin: true },
  { email: 'user@domain.com', password: '1234', name: 'Regular User', admin: false },
];

// Stands in for the course's mock backend: /api/authenticate issues a JWT, /api/orders needs one.
export const fakeBackendInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.endsWith('/api/authenticate') && req.method === 'POST') {
    const { email, password } = req.body as { email: string; password: string };
    const user = USERS.find((u) => u.email === email && u.password === password);
    if (!user) return of(new HttpResponse({ status: 200, body: {} }));
    const exp = Math.floor(Date.now() / 1000) + 60 * 60;
    return of(
      new HttpResponse({
        status: 200,
        body: { token: createToken({ name: user.name, admin: user.admin, exp }) },
      }),
    );
  }
  if (req.url.endsWith('/api/orders') && req.method === 'GET') {
    const token = req.headers.get('Authorization')?.replace('Bearer ', '');
    const payload = token ? decodeToken(token) : null;
    if (!payload || isExpired(payload)) {
      return throwError(() => new HttpErrorResponse({ status: 401, statusText: 'Unauthorized' }));
    }
    return of(new HttpResponse({ status: 200, body: [1, 2, 3] }));
  }
  return next(req);
};
