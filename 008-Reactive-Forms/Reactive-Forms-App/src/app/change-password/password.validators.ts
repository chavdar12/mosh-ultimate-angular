import { AbstractControl, ValidationErrors } from '@angular/forms';

export const CURRENT_PASSWORD = '1234';

export class PasswordValidators {
  // stands in for checking the old password on the server
  static validOldPassword(control: AbstractControl): Promise<ValidationErrors | null> {
    return new Promise((resolve) =>
      setTimeout(
        () => resolve(control.value === CURRENT_PASSWORD ? null : { invalidOldPassword: true }),
        100,
      ),
    );
  }

  static passwordsShouldMatch(group: AbstractControl): ValidationErrors | null {
    const newPassword = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return newPassword === confirm ? null : { passwordsShouldMatch: true };
  }
}
