import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('Routing', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
  });

  it('home links to archives, which show their params and go back', async () => {
    const harness = await RouterTestingHarness.create('/');
    const link = harness.routeNativeElement!.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('/archive/2017/1');

    await harness.navigateByUrl('/archive/2017/2');
    expect(harness.routeNativeElement!.querySelector('h2')!.textContent).toBe('Archive for 2017/2');
    harness.routeNativeElement!.querySelector('button')!.click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement!.querySelector('h2')!.textContent).toBe('Archives');
  });

  it('followers read query params and link to profiles', async () => {
    const harness = await RouterTestingHarness.create('/followers?page=2&order=oldest');
    TestBed.inject(HttpTestingController)
      .expectOne('https://api.github.com/users/mosh-hamedani/followers')
      .flush([{ id: 7, login: 'ann', avatar_url: 'a.png' }]);
    harness.detectChanges();
    const el = harness.routeNativeElement!;
    expect(el.querySelector('.query')!.textContent).toBe('Page 2, order oldest');
    expect(el.querySelector('.follower a')!.getAttribute('href')).toBe(
      '/followers/7/ann?page=1&order=newest',
    );
  });

  it('profile shows route params and unknown urls show not found', async () => {
    const harness = await RouterTestingHarness.create('/followers/7/ann');
    expect(harness.routeNativeElement!.querySelector('.profile')!.textContent).toBe('ann (id 7)');
    await harness.navigateByUrl('/nope');
    expect(harness.routeNativeElement!.textContent).toContain('Not Found');
  });
});
