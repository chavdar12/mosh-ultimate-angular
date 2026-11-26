import { Component, ErrorHandler, OnInit, inject, signal } from '@angular/core';
import { NotFoundError } from '../common/errors';
import { Post, PostService } from './post.service';

// Lesson code: CRUD with optimistic updates, rolling back and handling expected errors.
@Component({
  selector: 'app-posts',
  template: `
    <input
      class="form-control mb-2"
      aria-label="New post title"
      #title
      (keyup.enter)="createPost(title)"
    />
    <ul class="list-group">
      @for (post of posts(); track post) {
        <li class="list-group-item d-flex justify-content-between">
          {{ post.title }}
          <span>
            <button
              type="button"
              class="btn btn-sm btn-outline-secondary update"
              (click)="updatePost(post)"
            >
              Update
            </button>
            <button
              type="button"
              class="btn btn-sm btn-outline-danger delete"
              (click)="deletePost(post)"
            >
              Delete
            </button>
          </span>
        </li>
      }
    </ul>
    @if (message()) {
      <div class="alert alert-warning mt-2 message">{{ message() }}</div>
    }
  `,
})
export class Posts implements OnInit {
  private readonly service = inject(PostService);
  private readonly errorHandler = inject(ErrorHandler);
  protected readonly posts = signal<Post[]>([]);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (posts) => this.posts.set(posts.slice(0, 10)),
      error: (e) => this.errorHandler.handleError(e),
    });
  }

  createPost(input: HTMLInputElement): void {
    const post: Post = { title: input.value };
    input.value = '';
    this.posts.update((list) => [post, ...list]);
    this.service.create(post).subscribe({
      next: (created) => this.posts.update((list) => list.map((p) => (p === post ? created : p))),
      error: (e) => {
        this.posts.update((list) => list.filter((p) => p !== post));
        this.errorHandler.handleError(e);
      },
    });
  }

  updatePost(post: Post): void {
    this.service.update(post).subscribe({ error: (e) => this.errorHandler.handleError(e) });
  }

  deletePost(post: Post): void {
    const before = this.posts();
    this.posts.update((list) => list.filter((p) => p !== post));
    this.service.delete(post.id!).subscribe({
      error: (e) => {
        if (e instanceof NotFoundError)
          return this.message.set('This post has already been deleted.');
        this.posts.set(before);
        this.errorHandler.handleError(e);
      },
    });
  }
}
