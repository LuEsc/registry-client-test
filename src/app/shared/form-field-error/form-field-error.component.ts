import { Component, Input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-form-field-error',
  standalone: true,
  imports: [],
  templateUrl: './form-field-error.component.html',
  styleUrl: './form-field-error.component.css',
})
export class FormFieldErrorComponent {
  @Input() control: AbstractControl | null = null;
  @Input() fieldName = '';
  @Input() customMessages: { [key: string]: string } = {};

  // Default error messages
  private defaultMessages: {
    [key: string]: (error: any, fieldName: string) => string;
  } = {
    required: () => `${this.fieldName} is required.`,
    email: () => `Please enter a valid email address.`,
    pattern: () => `Please enter a valid ${this.fieldName.toLowerCase()}.`,
    minlength: (error) =>
      `${this.fieldName} must be at least ${error.requiredLength} characters long.`,
    maxlength: (error) =>
      `${this.fieldName} cannot exceed ${error.requiredLength} characters.`,
    min: (error) => `${this.fieldName} must be at least ${error.min}.`,
    max: (error) => `${this.fieldName} cannot exceed ${error.max}.`,
    matDatepickerParse: () => `Please enter a valid date.`,
    matDatepickerMin: () => `Date cannot be before the minimum allowed date.`,
    matDatepickerMax: () => `Date cannot be after the maximum allowed date.`,
  };

  get errorMessage(): string | null {
    if (!this.shouldShowError()) {
      return null;
    }

    const errors = this.control!.errors!;
    const firstErrorKey = Object.keys(errors)[0];

    // Verify if there is a custom message
    if (this.customMessages[firstErrorKey]) {
      return this.customMessages[firstErrorKey];
    }

    // use default message if available
    if (this.defaultMessages[firstErrorKey]) {
      return this.defaultMessages[firstErrorKey](
        errors[firstErrorKey],
        this.fieldName
      );
    }

    // generic error message
    return `${this.fieldName} is invalid.`;
  }

  get hasError(): boolean | null {
    return this.shouldShowError();
  }

  private shouldShowError(): boolean | null {
    return (
      this.control &&
      (this.control.touched || this.control.dirty) &&
      this.control.invalid &&
      Object.keys(this.control.errors!).length > 0
    );
  }

  get allErrors(): ValidationErrors | null {
    return this.control?.errors || null;
  }
}
