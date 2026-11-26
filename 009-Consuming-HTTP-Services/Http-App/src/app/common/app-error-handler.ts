import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    // a real app would also log this to a server
    alert('An unexpected error occurred.');
    console.error(error);
  }
}
