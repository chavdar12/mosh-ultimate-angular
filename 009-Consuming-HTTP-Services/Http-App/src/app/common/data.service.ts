import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { AppError, BadInput, NotFoundError } from './errors';

export interface Resource {
  id?: number;
}

/** Reusable CRUD over one REST endpoint, mapping HTTP errors to AppError types. */
export class DataService<T extends Resource> {
  constructor(
    protected readonly url: string,
    protected readonly http: HttpClient,
  ) {}

  getAll(): Observable<T[]> {
    return this.http.get<T[]>(this.url).pipe(catchError(this.handleError));
  }

  create(resource: T): Observable<T> {
    return this.http.post<T>(this.url, resource).pipe(catchError(this.handleError));
  }

  update(resource: T): Observable<T> {
    return this.http
      .patch<T>(`${this.url}/${resource.id}`, { isRead: true })
      .pipe(catchError(this.handleError));
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    if (error.status === 400) return throwError(() => new BadInput(error));
    if (error.status === 404) return throwError(() => new NotFoundError(error));
    return throwError(() => new AppError(error));
  }
}
