import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ClientFormComponent } from '../components/client-form/client-form.component';
import { ClientListComponent } from '../components/client-list/client-list.component';
import { ClientService } from '../../../services/client.service';
import { Client } from '../../../interfaces/client';
import { NotificationMessageComponent } from '../../../shared/notification-message/notification-message.component';
import { NotificationService } from '../../../shared/notification-message/notification.service';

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
  isLoading = signal<boolean>(false);
  isSaved = signal<boolean>(false);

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
    console.log(client);
    this.clientToEdit.set(client);
  }

  onDelete(client: Client) {
    if (!client.id) {
      return;
    }

    this.clientService.deleteClient(client.id);
    this.notificationService.show('success', 'Client deleted successfully');
  }

  private saveOrUpdateClient(client: Client) {
    const mappedClient = this.mappedClientData(client);

    if (mappedClient.id) {
      this.clientService.updateClient(mappedClient.id, mappedClient);
      this.notificationService.show('success', 'Client updated successfully');
    } else {
      this.clientService.saveClient(mappedClient);
      this.notificationService.show('success', 'Client saved successfully');
    }

    this.isSaved.set(true);
  }

  private mappedClientData(client: Client): Client {
    return {
      ...client,
      name: this.buildFullName(client),
    };
  }

  private buildFullName(clientData: Partial<Client>): string {
    return `${clientData.firstName ?? ''} ${clientData.lastName ?? ''}`.trim();
  }

  ngOnInit(): void {
    this.initialClients();
  }
}
