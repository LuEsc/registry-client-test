import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ClientFormComponent } from '../components/client-form/client-form.component';
import { ClientListComponent } from '../components/client-list/client-list.component';
import { ClientService } from '../../../services/client.service';
import { Client } from '../../../interfaces/client';
import { NotificationMessageComponent } from '../../../shared/notification-message/notification-message.component';
import { NotificationService } from '../../../shared/notification-message/notification.service';
import {
  CLIENT_DELETED_SUCCESSFULLY,
  CLIENT_NOT_VALID,
  CLIENT_SAVED_SUCCESSFULLY,
  CLIENT_UPDATED_SUCCESSFULLY,
} from '../../../utils/message.constants';

@Component({
  selector: 'app-client-management',
  standalone: true,
  imports: [
    ClientFormComponent,
    ClientListComponent,
    NotificationMessageComponent,
  ],
  templateUrl: './client-management.component.html',
  styleUrl: './client-management.component.css',
})
export class ClientManagementComponent implements OnInit {
  clientService = inject(ClientService);
  notificationService = inject(NotificationService);
  clientToEdit = signal<Client | null>(null);

  // computed signals to load clients from service
  clients = computed<Client[]>(() => this.clientService.getClients());

  // signals to handle loading and clear states
  isLoading = signal<boolean>(false);
  canClear = signal<boolean>(false);

  // load clients from service
  initialClients(): void {
    this.isLoading.set(true);

    try {
      this.clientService.loadClients();
    } finally {
      this.isLoading.set(false);
    }
  }

  // submit client function if client has id then update else create
  onSubmit(client: Client) {
    this.saveOrUpdateClient(client);
  }

  onEdit(client: Client) {
    if (!client.id) {
      this.notificationService.show('error', CLIENT_NOT_VALID);
      return;
    }
    this.clientToEdit.set(client);
  }

  onDelete(client: Client) {
    if (!client.id) {
      this.notificationService.show('error', CLIENT_NOT_VALID);
      return;
    }

    this.clearClientToEditIfDeleted(client);

    this.clientService.deleteClient(client.id);
    this.notificationService.show('success', CLIENT_DELETED_SUCCESSFULLY);
  }

  // avoid to edit client after delete if client id is the same to clientToEdit
  private clearClientToEditIfDeleted(client: Client): void {
    if (this.clientToEdit()?.id === client.id) {
      this.canClear.set(true);
      this.clientToEdit.set(null);
    }
  }

  // save or update client if client has id then update else create
  private saveOrUpdateClient(client: Client) {
    const mappedClient = this.mappedClientData(client);

    if (mappedClient.id) {
      this.clientService.updateClient(mappedClient.id, mappedClient);
      this.notificationService.show('success', CLIENT_UPDATED_SUCCESSFULLY);
    } else {
      this.clientService.saveClient(mappedClient);
      this.notificationService.show('success', CLIENT_SAVED_SUCCESSFULLY);
    }

    this.canClear.set(true);
  }

  // map client data to client object adding name property
  private mappedClientData(client: Client): Client {
    return {
      ...client,
      name: this.buildFullName(client),
    };
  }

  // build full name from client data
  private buildFullName(clientData: Partial<Client>): string {
    return `${clientData.firstName ?? ''} ${clientData.lastName ?? ''}`.trim();
  }

  ngOnInit(): void {
    this.initialClients();
  }
}
