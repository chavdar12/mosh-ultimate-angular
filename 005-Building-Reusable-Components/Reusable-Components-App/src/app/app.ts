import { Component, signal } from '@angular/core';
import { Favorite, FavoriteChangedEventArgs } from './favorite/favorite';
import { Like } from './like/like';
import { Panel } from './panel/panel';

@Component({
  selector: 'app-root',
  imports: [Favorite, Panel, Like],
  template: `
    <app-panel>
      <div class="heading">Post title</div>
      <div class="body">
        <app-favorite [is-favorite]="post.isFavorite" (change)="onFavoriteChanged($event)" />
        <app-like [likesCount]="tweet.likesCount" [isActive]="tweet.isLiked" />
      </div>
    </app-panel>
    <p class="log">{{ log() }}</p>
  `,
})
export class App {
  protected readonly post = { title: 'Title', isFavorite: true };
  protected readonly tweet = {
    body: 'Here is the body of a tweet...',
    isLiked: false,
    likesCount: 10,
  };
  protected readonly log = signal('');

  onFavoriteChanged(args: FavoriteChangedEventArgs): void {
    this.log.set(`Favorite changed: ${args.newValue}`);
  }
}
