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
  @Input() isSaved = false;
  @Input() clientToEdit: Client | null = null;

  clientForm = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{7,15}$/),
      Validators.minLength(7),
      Validators.maxLength(15),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  private populateForm(client: Client): void {
    this.clientForm.patchValue({
      firstName: client.firstName,
      lastName: client.lastName,
      phone: client.phone,
      email: client.email,
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isSaved'] && this.isSaved) {
      this.resetForm();
    }

    if (changes['clientToEdit'] && this.clientToEdit) {
      this.populateForm(this.clientToEdit);
    }
  }

  onSubmit(): void {
    if (this.clientForm.valid) {
      this.clientSubmit.emit(this.clientForm.value as any);
    } else {
      this.clientForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.clientForm.reset();
  }
}
