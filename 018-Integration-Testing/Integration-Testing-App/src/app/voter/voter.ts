import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-voter',
  template: `
    <div class="voter">
      <button
        type="button"
        class="upvote btn btn-link"
        [class.highlighted]="myVote() === 1"
        (click)="upVote()"
        aria-label="Upvote"
      >
        ▲
      </button>
      <span class="vote-count">{{ totalVotes }}</span>
      <button
        type="button"
        class="downvote btn btn-link"
        [class.highlighted]="myVote() === -1"
        (click)="downVote()"
        aria-label="Downvote"
      >
        ▼
      </button>
    </div>
  `,
})
export class Voter {
  readonly othersVote = input(0);
  readonly myVote = input(0);
  readonly vote = output<{ myVote: number }>();

  get totalVotes(): number {
    return this.othersVote() + this.myVote();
  }

  upVote(): void {
    if (this.myVote() !== 1) this.vote.emit({ myVote: 1 });
  }

  downVote(): void {
    if (this.myVote() !== -1) this.vote.emit({ myVote: -1 });
  }
}
