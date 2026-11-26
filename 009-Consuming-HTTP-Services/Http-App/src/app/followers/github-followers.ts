import { Component, ErrorHandler, OnInit, inject, signal } from '@angular/core';
import { Follower, GithubFollowersService } from './github-followers.service';

// Exercise: list a GitHub user's followers with avatar, login and profile link, using a DataService.
@Component({
  selector: 'app-github-followers',
  template: `
    @for (follower of followers(); track follower.id) {
      <div class="d-flex align-items-center mb-2 follower">
        <img
          class="rounded-circle me-3"
          width="48"
          height="48"
          [src]="follower.avatar_url"
          [alt]="follower.login"
        />
        <div>
          <strong>{{ follower.login }}</strong
          ><br />
          <a [href]="follower.html_url">{{ follower.html_url }}</a>
        </div>
      </div>
    }
  `,
})
export class GithubFollowers implements OnInit {
  private readonly service = inject(GithubFollowersService);
  private readonly errorHandler = inject(ErrorHandler);
  protected readonly followers = signal<Follower[]>([]);

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (followers) => this.followers.set(followers),
      error: (e) => this.errorHandler.handleError(e),
    });
  }
}
