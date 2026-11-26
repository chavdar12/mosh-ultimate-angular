import { Store } from './lite-store';
import { StoreEntity } from './lite-store.model';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoState extends StoreEntity<Todo> {
  loaded: boolean;
}

const initialState: TodoState = { ids: [], entities: {}, loaded: false };

class TodoStore extends Store<TodoState> {}

const todos: Todo[] = [
  { id: 'a', title: 'Eat Pizza', completed: false },
  { id: 'b', title: 'Get To Work', completed: true },
];

describe('Store', () => {
  it('exposes the initial state as a snapshot', () => {
    expect(new TodoStore(initialState).state).toEqual(initialState);
  });

  it('merges partial updates and returns the new state', () => {
    const store = new TodoStore(initialState);
    const next = store.setState(() => ({ loaded: true }));
    expect(next).toBe(store.state);
    expect(store.state).toEqual({ ids: [], entities: {}, loaded: true });
  });

  it('deep-freezes state by default', () => {
    const store = new TodoStore(initialState);
    store.setState(() => ({ entities: store.toEntities(todos) }));
    expect(Object.isFrozen(store.state)).toBe(true);
    expect(Object.isFrozen(store.state.entities['a'])).toBe(true);
  });

  it('can turn freezing off', () => {
    const store = new TodoStore({ ...initialState }, { freeze: false });
    expect(Object.isFrozen(store.state)).toBe(false);
  });

  it('selects by key or function, skipping unchanged values', () => {
    const store = new TodoStore(initialState);
    const loaded: boolean[] = [];
    const byFn: boolean[] = [];
    store.select('loaded').subscribe((v) => loaded.push(v));
    store.select((s) => s.loaded).subscribe((v) => byFn.push(v));
    store.setState(() => ({ loaded: true }));
    store.setState(() => ({ loaded: true }));
    expect(loaded).toEqual([false, true]);
    expect(byFn).toEqual([false, true]);
  });

  it('builds entities and keeps ids in sync on add and remove', () => {
    const store = new TodoStore(initialState);
    store.setState(() => ({ entities: store.toEntities(todos) }));
    expect(store.state.ids).toEqual(['a', 'b']);

    store.setState(({ entities }) => ({
      entities: { ...entities, c: { id: 'c', title: 'Sleep', completed: false } },
    }));
    expect(store.state.ids).toEqual(['a', 'b', 'c']);

    store.setState(({ entities }) => {
      const { a: _removed, ...rest } = entities;
      return { entities: rest };
    });
    expect(store.state.ids).toEqual(['b', 'c']);
  });

  it('indexes entities by a custom entityId', () => {
    interface User {
      uid: string;
      name: string;
    }
    class UserStore extends Store<StoreEntity<User>> {}
    const store = new UserStore({ ids: [], entities: {} }, { entityId: 'uid' });
    expect(store.toEntities([{ uid: 'u1', name: 'Ann' }])).toEqual({
      u1: { uid: 'u1', name: 'Ann' },
    });
  });

  it('composes memoized selectors', () => {
    const store = new TodoStore(initialState);
    const getTodos = (s: TodoState) => s.ids.map((id) => s.entities[id]);
    const projector = vi.fn((list: Todo[]) => list.filter((t) => t.completed));
    const completed = store.createSelector(getTodos, projector);

    store.setState(() => ({ entities: store.toEntities(todos) }));
    const seen: Todo[][] = [];
    store.select(completed).subscribe((v) => seen.push(v));
    expect(seen).toEqual([[todos[1]]]);

    // an unrelated update keeps the same entities, so the projector is not re-run
    const count = vi.fn((entities: TodoState['entities']) => Object.keys(entities).length);
    const countTodos = store.createSelector((s: TodoState) => s.entities, count);
    countTodos(store.state);
    store.setState(() => ({ loaded: true }));
    expect(countTodos(store.state)).toBe(2);
    expect(count).toHaveBeenCalledTimes(1);
  });

  it('completes subscribers on destroy', () => {
    const store = new TodoStore(initialState);
    const complete = vi.fn();
    store.select('loaded').subscribe({ complete });
    store.destroy();
    expect(complete).toHaveBeenCalled();
  });
});
