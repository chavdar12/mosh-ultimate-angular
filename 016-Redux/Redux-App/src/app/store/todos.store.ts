import {
  createActionGroup,
  createFeature,
  createReducer,
  createSelector,
  emptyProps,
  on,
  props,
} from '@ngrx/store';

export interface Todo {
  id: number;
  title: string;
  isCompleted: boolean;
}

export interface TodosState {
  todos: Todo[];
  lastUpdate: Date | null;
}

const initialState: TodosState = { todos: [], lastUpdate: null };

// The course used @angular-redux (Redux for Angular); NgRx is today's Redux implementation for Angular.
export const TodoActions = createActionGroup({
  source: 'Todos',
  events: {
    Add: props<{ title: string }>(),
    Toggle: props<{ id: number }>(),
    Remove: props<{ id: number }>(),
    'Clear All': emptyProps(),
  },
});

let nextId = 1;

export const todosFeature = createFeature({
  name: 'tasking',
  reducer: createReducer(
    initialState,
    on(TodoActions.add, (state, { title }) => ({
      todos: [...state.todos, { id: nextId++, title, isCompleted: false }],
      lastUpdate: new Date(),
    })),
    on(TodoActions.toggle, (state, { id }) => ({
      todos: state.todos.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)),
      lastUpdate: new Date(),
    })),
    on(TodoActions.remove, (state, { id }) => ({
      todos: state.todos.filter((t) => t.id !== id),
      lastUpdate: new Date(),
    })),
    on(TodoActions.clearAll, () => ({ todos: [], lastUpdate: new Date() })),
  ),
  extraSelectors: ({ selectTodos }) => ({
    selectTotal: createSelector(selectTodos, (todos) => todos.length),
  }),
});
