import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Client } from '../../../../interfaces/client';

@Component({
  selector: 'app-client-details-dialog',
  standalone: true,
  imports: [],
  templateUrl: './client-details-dialog.component.html',
  styleUrl: './client-details-dialog.component.css',
})
export class ClientDetailsDialogComponent {
  @Input() isVisible = false;
  @Input() client: Client | null = null;

  @Output() closed = new EventEmitter<void>();
  @Output() editRequested = new EventEmitter<Client>();

  fields = [
    { key: 'name', label: 'Name', icon: 'bi-person-fill', type: 'text' },
    {
      key: 'firstName',
      label: 'First Name',
      icon: 'bi-person',
      type: 'text',
    },
    { key: 'lastName', label: 'Last Name', icon: 'bi-person', type: 'text' },
    { key: 'email', label: 'Email', icon: 'bi-envelope-fill', type: 'email' },
    {
      key: 'phone',
      label: 'Phone',
      icon: 'bi-telephone-fill',
      type: 'phone',
    },
    { key: 'id', label: 'ID', icon: 'bi-hash', type: 'id' },
  ];

  getValue(key: string): string {
    return (this.client as any)?.[key] || '';
  }

  onClose() {
    this.closed.emit();
  }
}
