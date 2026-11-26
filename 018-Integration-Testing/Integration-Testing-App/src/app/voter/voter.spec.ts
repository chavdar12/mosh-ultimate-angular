import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Voter } from './voter';

describe('Voter', () => {
  let fixture: ComponentFixture<Voter>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Voter);
    fixture.componentRef.setInput('othersVote', 20);
    fixture.componentRef.setInput('myVote', 1);
    fixture.detectChanges();
  });

  it('renders the total votes', () => {
    expect(fixture.debugElement.query(By.css('.vote-count')).nativeElement.textContent).toBe('21');
  });

  it('highlights the upvote button when I upvoted', () => {
    expect(fixture.debugElement.query(By.css('.upvote')).classes['highlighted']).toBe(true);
  });

  it('emits a vote when the downvote button is clicked', () => {
    const votes: number[] = [];
    fixture.componentInstance.vote.subscribe((v) => votes.push(v.myVote));
    fixture.debugElement.query(By.css('.downvote')).triggerEventHandler('click');
    fixture.debugElement.query(By.css('.upvote')).triggerEventHandler('click');
    expect(votes).toEqual([-1]);
  });
});
