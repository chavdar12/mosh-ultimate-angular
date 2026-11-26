import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { DataService } from '../common/data.service';

export interface Follower {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

@Injectable({ providedIn: 'root' })
export class GithubFollowersService extends DataService<Follower> {
  constructor() {
    super('https://api.github.com/users/mosh-hamedani/followers', inject(HttpClient));
  }
}
