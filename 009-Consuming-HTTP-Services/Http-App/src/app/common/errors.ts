// Expected errors the UI can handle; anything else is unexpected and goes to the global handler.
export class AppError {
  constructor(public readonly originalError?: unknown) {}
}

export class NotFoundError extends AppError {}

export class BadInput extends AppError {}
