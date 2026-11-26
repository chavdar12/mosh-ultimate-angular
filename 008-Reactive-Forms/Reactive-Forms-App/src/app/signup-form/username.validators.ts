import { AbstractControl, ValidationErrors } from '@angular/forms';

export const TAKEN_USERNAMES = ['mosh'];

export class UsernameValidators {
  static cannotContainSpace(control: AbstractControl): ValidationErrors | null {
    return typeof control.value === 'string' && control.value.includes(' ')
      ? { cannotContainSpace: true }
      : null;
  }

  // stands in for a server check
  static shouldBeUnique(control: AbstractControl): Promise<ValidationErrors | null> {
    return new Promise((resolve) =>
      setTimeout(
        () => resolve(TAKEN_USERNAMES.includes(control.value) ? { shouldBeUnique: true } : null),
        100,
      ),
    );
  }
}
