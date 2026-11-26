import { VoteComponent } from './vote';

describe('VoteComponent', () => {
  let component: VoteComponent;

  beforeEach(() => (component = new VoteComponent()));

  it('increments totalVotes when upvoted', () => {
    component.upVote();
    expect(component.totalVotes).toBe(1);
  });

  it('decrements totalVotes when downvoted', () => {
    component.downVote();
    expect(component.totalVotes).toBe(-1);
  });

  it('raises voteChanged with the new total when upvoted', () => {
    let total: number | null = null;
    component.voteChanged.subscribe((t) => (total = t));
    component.upVote();
    expect(total).toBe(1);
  });
});
