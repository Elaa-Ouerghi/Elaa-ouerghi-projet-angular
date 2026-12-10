import { AbstractControl, ValidationErrors } from '@angular/forms';

export function positivePrice(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === '') return null; // "required" handles empty values
  return Number(value) > 0 ? null : { positivePrice: true };
}