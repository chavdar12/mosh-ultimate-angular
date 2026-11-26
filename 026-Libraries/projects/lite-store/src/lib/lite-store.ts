import { BehaviorSubject, Observable, distinctUntilChanged, map } from 'rxjs';

import { EntityOf, StoreOptions } from './lite-store.model';

export type { EntityId, EntityOf, StoreOptions } from './lite-store.model';

type Selector<T, R> = (state: T) => R;

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

/** Extend this in a service to get a reactive, frozen state store with entity support. */
export abstract class Store<T extends object> {
  private readonly subject: BehaviorSubject<T>;
  private readonly freeze: boolean;
  private readonly entityId: string;

  constructor(initialState: T, options: StoreOptions<T> = {}) {
    this.freeze = options.freeze ?? true;
    this.entityId = options.entityId ?? 'id';
    this.subject = new BehaviorSubject(this.compose(initialState));
  }

  /** Snapshot of the current state. */
  get state(): T {
    return this.subject.getValue();
  }

  select<K extends keyof T>(key: K): Observable<T[K]>;
  select<R>(selector: Selector<T, R>): Observable<R>;
  select(selector: keyof T | Selector<T, unknown>): Observable<unknown> {
    const project: Selector<T, unknown> =
      typeof selector === 'function' ? selector : (state) => state[selector];
    return this.subject.pipe(map(project), distinctUntilChanged());
  }

  /** Merges the returned partial state into the current one and returns the new state. */
  setState(update: (state: T) => Partial<T>): T {
    const next = this.compose({ ...this.state, ...update(this.state) });
    this.subject.next(next);
    return next;
  }

  /** Like NGRX `createSelector`: input selectors, then a projector that gets their results. Memoized on its inputs. */
  createSelector<A, R>(s1: Selector<T, A>, projector: (a: A) => R): Selector<T, R>;
  createSelector<A, B, R>(
    s1: Selector<T, A>,
    s2: Selector<T, B>,
    projector: (a: A, b: B) => R,
  ): Selector<T, R>;
  createSelector<A, B, C, R>(
    s1: Selector<T, A>,
    s2: Selector<T, B>,
    s3: Selector<T, C>,
    projector: (a: A, b: B, c: C) => R,
  ): Selector<T, R>;
  createSelector(...fns: Array<(...args: any[]) => unknown>): Selector<T, unknown> {
    const projector = fns.pop()!;
    let lastArgs: unknown[] | undefined;
    let lastResult: unknown;
    return (state: T) => {
      const args = fns.map((fn) => fn(state));
      if (!lastArgs || args.some((arg, i) => arg !== lastArgs![i])) {
        lastArgs = args;
        lastResult = projector(...args);
      }
      return lastResult;
    };
  }

  /** Indexes a list by the store's `entityId` (default `id`). */
  toEntities(items: EntityOf<T>[]): { [id: string]: EntityOf<T> } {
    return Object.fromEntries(
      items.map((item) => [String((item as Record<string, unknown>)[this.entityId]), item]),
    );
  }

  /** Completes the state stream, ending every subscription. */
  destroy(): void {
    this.subject.complete();
  }

  private compose(state: T): T {
    const entities = (state as { entities?: object }).entities;
    const next =
      entities && typeof entities === 'object' ? { ...state, ids: Object.keys(entities) } : state;
    return this.freeze ? deepFreeze(next) : next;
  }
}
