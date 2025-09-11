import { Component, Input, OnChanges, Output } from '@angular/core';
import { FormFieldErrorComponent } from '../../../../shared/form-field-error/form-field-error.component';
import { Client } from '../../../../interfaces/client';
import { EventEmitter } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [FormFieldErrorComponent, ReactiveFormsModule],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.css',
})
export class ClientFormComponent implements OnChanges {
  @Output() clientSubmit = new EventEmitter<Client>();
  @Input() canClear = false;
  @Input() clientToEdit: Client | null = null;

  clientForm = new FormGroup({
    firstName: new FormControl<string>('', [Validators.required]),
    lastName: new FormControl<string>('', [Validators.required]),
    phone: new FormControl<string>('', [
      Validators.required,
      Validators.pattern(/^[0-9]{7,15}$/),
      Validators.minLength(7),
      Validators.maxLength(15),
    ]),
    email: new FormControl<string>('', [Validators.required, Validators.email]),
  });

  onSubmit(): void {
    if (this.clientForm.valid) {
      const clientToSave: Client = {
        firstName: this.getValue('firstName'),
        lastName: this.getValue('lastName'),
        phone: this.getValue('phone'),
        email: this.getValue('email'),
        id: this.clientToEdit?.id ?? '',
        name: '',
      };

      this.clientSubmit.emit(clientToSave);
    } else {
      this.clientForm.markAllAsTouched(); // mark all form controls as touched because the form is invalid
    }
  }

  onCancel(): void {
    this.resetForm();
  }

  // get value from form control avoiding null or undefined and error type
  private getValue(controlName: keyof typeof this.clientForm.controls): string {
    return this.clientForm.get(controlName)?.value ?? '';
  }

  private populateForm(client: Client): void {
    this.clientForm.patchValue({
      firstName: client.firstName,
      lastName: client.lastName,
      phone: client.phone,
      email: client.email,
    });
  }

  private resetForm(): void {
    this.clientForm.reset();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['canClear'] && this.canClear) {
      this.resetForm();
    }

    if (changes['clientToEdit'] && this.clientToEdit) {
      this.populateForm(this.clientToEdit);
    }
  }
}
