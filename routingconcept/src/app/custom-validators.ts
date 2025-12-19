import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidator {
  // Custom validator to disallow special characters
  static noSpecialChars(control: AbstractControl): ValidationErrors | null {
    const regex = /^[a-zA-Z0-9 ]*$/;
    if (control.value && !regex.test(control.value)) {
      return { specialCharNotAllowed: true };
    }
    return null;
  }

  // Custom validator to ensure age is between 18 and 60
  static ageRange(control: AbstractControl): ValidationErrors | null {
    if (control.value && (control.value < 18 || control.value > 60)) {
      return { ageOutOfRange: true };
    }
    return null;
  }
}
