import { Injectable, Signal, computed, signal } from '@angular/core';

type Tree = Record<string, unknown>;
const STORAGE_KEY = 'oshop-db';

// shortcut: a local stand-in for Firebase Realtime Database (path-based get/set/update/push/remove),
// stored in localStorage and kept live across tabs. Swap in AngularFire when there is a Firebase project.
@Injectable({ providedIn: 'root' })
export class Db {
  private readonly data = signal<Tree>(this.load());

  constructor() {
    addEventListener('storage', (e) => e.key === STORAGE_KEY && this.data.set(this.load()));
  }

  /** Live value at a path (`products/abc`), or null. */
  object<T>(path: string): Signal<T | null> {
    return computed(() => (this.get(this.data(), path) as T | undefined) ?? null);
  }

  /** Live children of a path as key/value pairs. */
  list<T>(path: string): Signal<{ key: string; value: T }[]> {
    return computed(() =>
      Object.entries((this.get(this.data(), path) as Record<string, T> | undefined) ?? {}).map(
        ([key, value]) => ({
          key,
          value,
        }),
      ),
    );
  }

  snapshot<T>(path: string): T | null {
    return (this.get(this.data(), path) as T | undefined) ?? null;
  }

  set(path: string, value: unknown): void {
    this.write((tree) => this.put(tree, path, value));
  }

  update(path: string, changes: object): void {
    this.write((tree) =>
      this.put(tree, path, { ...((this.get(tree, path) as object) ?? {}), ...changes }),
    );
  }

  push(path: string, value: unknown): string {
    const key = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    this.set(`${path}/${key}`, value);
    return key;
  }

  remove(path: string): void {
    this.write((tree) => this.put(tree, path, undefined));
  }

  private get(tree: Tree, path: string): unknown {
    return path
      .split('/')
      .reduce<unknown>((node, part) => (node as Tree | undefined)?.[part], tree);
  }

  // copy-on-write so computed() readers see a new object
  private put(tree: Tree, path: string, value: unknown): Tree {
    const [head, ...rest] = path.split('/');
    const next = { ...tree };
    const child = rest.length ? this.put((tree[head] as Tree) ?? {}, rest.join('/'), value) : value;
    if (child === undefined) delete next[head];
    else next[head] = child;
    return next;
  }

  private write(change: (tree: Tree) => Tree): void {
    const next = change(this.data());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    this.data.set(next);
  }

  private load(): Tree {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
  }
}
