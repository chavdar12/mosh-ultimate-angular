import { Routes } from '@angular/router';
import { Archive } from './archive/archive';
import { GithubFollowers } from './followers/github-followers';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { GithubProfile } from './profile/github-profile';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'archive/:year/:month', component: Archive },
  { path: 'followers/:id/:username', component: GithubProfile },
  { path: 'followers', component: GithubFollowers },
  { path: '**', component: NotFound },
];
