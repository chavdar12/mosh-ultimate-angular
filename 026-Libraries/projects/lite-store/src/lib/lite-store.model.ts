export interface StoreEntity<E> {
  ids: string[];
  entities: { [id: string]: E };
}

/** The entity type a state holds, when the state extends `StoreEntity<E>`. */
export type EntityOf<T> = T extends StoreEntity<infer E> ? E : never;

/** A key of the entity used to index `entities`; any string when the state has no entities. */
export type EntityId<T> = [EntityOf<T>] extends [never] ? string : keyof EntityOf<T> & string;

export type StoreOptions<T> = {
  freeze?: boolean;
  entityId?: EntityId<T>;
};
