import { Component, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-vote',
  template: `{{ totalVotes }}`,
})
export class VoteComponent {
  totalVotes = 0;
  readonly voteChanged = new EventEmitter<number>();

  upVote(): void {
    this.totalVotes++;
    this.voteChanged.emit(this.totalVotes);
  }

  downVote(): void {
    this.totalVotes--;
  }
}
