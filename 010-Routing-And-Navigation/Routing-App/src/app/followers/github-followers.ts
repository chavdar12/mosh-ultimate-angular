import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest, map, switchMap } from 'rxjs';

interface Follower {
  id: number;
  login: string;
  avatar_url: string;
}

// Lesson code: followers list with route links carrying params and query params,
// and reading query params as an observable.
@Component({
  selector: 'app-github-followers',
  imports: [RouterLink],
  template: `
    <p class="query">Page {{ query()?.page ?? 1 }}, order {{ query()?.order ?? 'newest' }}</p>
    @for (f of followers(); track f.id) {
      <div class="d-flex align-items-center mb-2 follower">
        <img
          class="rounded-circle me-3"
          width="40"
          height="40"
          [src]="f.avatar_url"
          [alt]="f.login"
        />
        <a
          [routerLink]="['/followers', f.id, f.login]"
          [queryParams]="{ page: 1, order: 'newest' }"
          >{{ f.login }}</a
        >
      </div>
    }
  `,
})
export class GithubFollowers {
  private readonly route = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);

  protected readonly query = toSignal(
    this.route.queryParamMap.pipe(map((q) => ({ page: q.get('page'), order: q.get('order') }))),
  );

  protected readonly followers = toSignal(
    combineLatest([this.route.paramMap, this.route.queryParamMap]).pipe(
      switchMap(() =>
        this.http.get<Follower[]>('https://api.github.com/users/mosh-hamedani/followers'),
      ),
    ),
    { initialValue: [] },
  );
}
