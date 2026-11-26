import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { DataService } from '../common/data.service';

export interface Post {
  id?: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class PostService extends DataService<Post> {
  constructor() {
    super('https://jsonplaceholder.typicode.com/posts', inject(HttpClient));
  }
}
