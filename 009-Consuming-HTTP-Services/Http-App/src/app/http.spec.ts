import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GithubFollowers } from './followers/github-followers';
import { Posts } from './posts/posts';

const POSTS = 'https://jsonplaceholder.typicode.com/posts';

describe('HTTP services', () => {
  let http: HttpTestingController;
  const handleError = vi.fn();

  beforeEach(() => {
    handleError.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ErrorHandler, useValue: { handleError } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function renderPosts() {
    const fixture = TestBed.createComponent(Posts);
    fixture.detectChanges();
    http.expectOne(POSTS).flush([{ id: 1, title: 'first' }]);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('creates optimistically and keeps the server copy', () => {
    const { fixture, el } = renderPosts();
    const input = el.querySelector('input')!;
    input.value = 'new';
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();
    expect(el.querySelectorAll('li')[0].textContent).toContain('new');
    const req = http.expectOne(POSTS);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 101, title: 'new' });
  });

  it('rolls back a failed create and reports it', () => {
    const { fixture, el } = renderPosts();
    const input = el.querySelector('input')!;
    input.value = 'bad';
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    http.expectOne(POSTS).flush(null, { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(el.querySelectorAll('li').length).toBe(1);
    expect(handleError).toHaveBeenCalled();
  });

  it('treats deleting a missing post as an expected error', () => {
    const { fixture, el } = renderPosts();
    el.querySelector<HTMLButtonElement>('.delete')!.click();
    http.expectOne(`${POSTS}/1`).flush(null, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();
    expect(el.querySelector('.message')!.textContent).toContain('already been deleted');
    expect(handleError).not.toHaveBeenCalled();
  });

  it('lists GitHub followers', () => {
    const fixture = TestBed.createComponent(GithubFollowers);
    fixture.detectChanges();
    http
      .expectOne('https://api.github.com/users/mosh-hamedani/followers')
      .flush([{ id: 1, login: 'ann', avatar_url: 'a.png', html_url: 'https://github.com/ann' }]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.follower strong').textContent).toBe('ann');
  });
});
