import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { AuthService } from './shared/auth.service';
import { Db } from './shared/db';
import { ProductService } from './shared/product.service';
import { seed } from './shared/seed';
import { App } from './app';

function settle(harness: RouterTestingHarness) {
  harness.detectChanges();
  return harness.fixture.whenStable();
}

describe('Oshop', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    seed(TestBed.inject(Db));
  });

  it('filters the catalog by category query param', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement!.querySelectorAll('.product').length).toBe(5);
    await harness.navigateByUrl('/?category=dairy');
    const titles = [...harness.routeNativeElement!.querySelectorAll('.product .card-title')].map(
      (e) => e.textContent,
    );
    expect(titles).toEqual(['Milk']);
  });

  it('sends anonymous users to login with a returnUrl, and keeps customers out of admin', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/check-out');
    expect(harness.routeNativeElement!.querySelector('h2')!.textContent).toBe('Login');

    TestBed.inject(AuthService).login('customer', '/admin/products');
    await settle(harness);
    expect(harness.routeNativeElement!.querySelector('.product')).not.toBeNull(); // bounced to the catalog
  });

  it('admin creates a product with a validated form and finds it via search', async () => {
    TestBed.inject(AuthService).login('admin');
    const harness = await RouterTestingHarness.create('/admin/products/new');
    const el = harness.routeNativeElement!;
    const set = (id: string, value: string) => {
      const input = el.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
    };
    set('title', 'Cheese');
    set('price', '4');
    set('category', 'dairy');
    set('imageUrl', 'not a url');
    harness.detectChanges();
    const save = el.querySelector<HTMLButtonElement>('button')!;
    expect(save.disabled).toBe(true);
    set('imageUrl', 'https://example.com/cheese.png');
    harness.detectChanges();
    expect(el.querySelector('app-product-card .card-title')!.textContent).toBe('Cheese'); // live preview
    save.click();
    await settle(harness);

    const search = harness.routeNativeElement!.querySelector<HTMLInputElement>(
      'input[aria-label="Search products"]',
    )!;
    search.value = 'chee';
    search.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(
      [...harness.routeNativeElement!.querySelectorAll('.title')].map((e) => e.textContent),
    ).toEqual(['Cheese']);
    expect(TestBed.inject(ProductService).products().length).toBe(6);
  });

  it('customer adds to cart, checks out and sees the order', async () => {
    TestBed.inject(AuthService).login('customer');
    const app = TestBed.createComponent(App);
    const harness = await RouterTestingHarness.create('/');
    harness.routeNativeElement!.querySelectorAll<HTMLButtonElement>('.add')[0].click();
    await settle(harness);
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('.plus')!.click();
    app.detectChanges();
    expect(app.nativeElement.querySelector('.cart-count').textContent).toBe('2');

    await harness.navigateByUrl('/check-out');
    const el = harness.routeNativeElement!;
    for (const [id, value] of [
      ['name', 'Ann'],
      ['addressLine1', '1 Main St'],
      ['city', 'Sofia'],
    ]) {
      const input = el.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    harness.detectChanges();
    expect(el.querySelector('.total')!.textContent).toBe('$6.00');
    el.querySelector<HTMLButtonElement>('button')!.click();
    await settle(harness);
    expect(harness.routeNativeElement!.querySelector('.order')!.textContent).toContain(
      'has been placed',
    );

    await harness.navigateByUrl('/my/orders');
    expect(harness.routeNativeElement!.querySelector('td')!.textContent).toBe('Ann');
    app.detectChanges();
    expect(app.nativeElement.querySelector('.cart-count').textContent).toBe('0');
  });
});
