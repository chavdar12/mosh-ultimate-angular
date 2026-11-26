import { DestroyRef, Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface DbItem<T> {
  key: string;
  value: T;
}

// shortcut: a local stand-in for Firebase Realtime Database (AngularFire's list/push/update/remove),
// kept in localStorage and synced live across tabs via the storage event. Swap in AngularFire with a real project.
@Injectable({ providedIn: 'root' })
export class RealtimeDb {
  private readonly listeners = new Map<string, Set<() => void>>();

  constructor() {
    const onStorage = (e: StorageEvent) => e.key && this.notify(e.key.replace(/^db:/, ''));
    addEventListener('storage', onStorage);
    inject(DestroyRef).onDestroy(() => removeEventListener('storage', onStorage));
  }

  list<T>(path: string): Observable<DbItem<T>[]> {
    return new Observable((subscriber) => {
      const emit = () =>
        subscriber.next(Object.entries(this.read<T>(path)).map(([key, value]) => ({ key, value })));
      const set = this.listeners.get(path) ?? new Set();
      set.add(emit);
      this.listeners.set(path, set);
      emit();
      return () => set.delete(emit);
    });
  }

  push<T>(path: string, value: T): string {
    const key = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    this.write(path, { ...this.read<T>(path), [key]: value });
    return key;
  }

  update<T>(path: string, key: string, changes: Partial<T>): void {
    const data = this.read<T>(path);
    if (key in data) this.write(path, { ...data, [key]: { ...data[key], ...changes } });
  }

  remove(path: string, key: string): void {
    const { [key]: _removed, ...rest } = this.read(path);
    this.write(path, rest);
  }

  private read<T>(path: string): Record<string, T> {
    return JSON.parse(localStorage.getItem(`db:${path}`) ?? '{}');
  }

  private write(path: string, data: object): void {
    localStorage.setItem(`db:${path}`, JSON.stringify(data));
    this.notify(path);
  }

  private notify(path: string): void {
    this.listeners.get(path)?.forEach((emit) => emit());
  }
}
