import { Component } from '@angular/core';
import { GithubFollowers } from './followers/github-followers';
import { Posts } from './posts/posts';

@Component({
  selector: 'app-root',
  imports: [Posts, GithubFollowers],
  template: `<h2>Posts</h2>
    <app-posts />
    <h2 class="mt-4">GitHub Followers</h2>
    <app-github-followers />`,
})
export class App {}
