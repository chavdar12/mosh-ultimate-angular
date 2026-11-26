import { TestBed } from '@angular/core/testing';
import { provideState, provideStore } from '@ngrx/store';
import { App } from './app';
import { TodoActions, todosFeature } from './store/todos.store';

describe('Redux todos', () => {
  it('reducer adds, toggles, removes and clears', () => {
    const { reducer } = todosFeature;
    let state = reducer(undefined, TodoActions.add({ title: 'a' }));
    const id = state.todos[0].id;
    state = reducer(state, TodoActions.toggle({ id }));
    expect(state.todos[0].isCompleted).toBe(true);
    state = reducer(reducer(state, TodoActions.add({ title: 'b' })), TodoActions.remove({ id }));
    expect(state.todos.map((t) => t.title)).toEqual(['b']);
    expect(reducer(state, TodoActions.clearAll()).todos).toEqual([]);
  });

  it('list and dashboard share the store', () => {
    TestBed.configureTestingModule({ providers: [provideStore(), provideState(todosFeature)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const input = el.querySelector<HTMLInputElement>('input[aria-label="New todo"]')!;
    for (const title of ['one', 'two']) {
      input.value = title;
      input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    }
    fixture.detectChanges();
    expect(el.querySelector('.total')!.textContent).toBe('Total items: 2');
    el.querySelector<HTMLButtonElement>('.remove')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.total')!.textContent).toBe('Total items: 1');
    el.querySelector<HTMLButtonElement>('.clear')!.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('li').length).toBe(0);
  });
});
