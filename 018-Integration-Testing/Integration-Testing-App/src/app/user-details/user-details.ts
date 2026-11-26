import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-details',
  template: `<p class="user">User {{ id() }}</p>
    <button type="button" class="btn btn-primary" (click)="save()">Save</button>`,
})
export class UserDetails implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly id = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe((p) => {
      if (p.get('id') === '0') this.router.navigate(['not-found']);
      else this.id.set(p.get('id'));
    });
  }

  save(): void {
    this.router.navigate(['users']);
  }
}
