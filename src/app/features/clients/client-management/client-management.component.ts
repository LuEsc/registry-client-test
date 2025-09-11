import {
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { Subject, takeUntil, tap } from 'rxjs';
import { Client } from '../../../interfaces/client';
import { ClientService } from '../../../services/client.service';
import { ConfirmationDialogComponent } from '../../../shared/dialog/confirm-dialog.component';
import { NotificationMessageComponent } from '../../../shared/notification-message/notification-message.component';
import { NotificationService } from '../../../shared/notification-message/notification.service';
import {
  CLIENT_DELETED_SUCCESSFULLY,
  CLIENT_NOT_VALID,
  CLIENT_SAVED_SUCCESSFULLY,
  CLIENT_UPDATED_SUCCESSFULLY,
} from '../../../utils/message.constants';
import { ClientFormComponent } from '../components/client-form/client-form.component';
import { ClientListComponent } from '../components/client-list/client-list.component';
import { ClientDetailsDialogComponent } from '../components/client-details-dialog/client-details-dialog.component';

@Component({
  selector: 'app-client-management',
  standalone: true,
  imports: [
    ClientFormComponent,
    ClientListComponent,
    NotificationMessageComponent,
    ConfirmationDialogComponent,
    ClientDetailsDialogComponent,
  ],
  templateUrl: './client-management.component.html',
  styleUrl: './client-management.component.css',
})
export class ClientManagementComponent implements OnInit, OnDestroy {
  clientService = inject(ClientService);
  notificationService = inject(NotificationService);
  clientToEdit = signal<Client | null>(null);
  clientToDelete = signal<Client | null>(null);
  clientToView = signal<Client | null>(null);

  // computed signals to load clients from service
  clients = computed<Client[]>(() => this.clientService.getClients());

  // signals to handle loading and clear states
  isLoading = signal<boolean>(false);
  canClear = signal<boolean>(false);

  //signals to handle delete confirmation
  showDeleteDialog = signal<boolean>(false);
  isDeletingClient = signal<boolean>(false);

  // signals to handle details confirmation
  showDetailsDialog = signal<boolean>(false);

  // destroy$ to unsubscribe from observables
  private destroy$ = new Subject<void>();

  // load clients from service
  initialClients(): void {
    this.isLoading.set(true);

    this.clientService
      .loadClients()
      .pipe(
        takeUntil(this.destroy$), // execute until destroy$ emits for unsubscribe
        tap(() => this.isLoading.set(false))
      )
      .subscribe();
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

    this.clientToDelete.set(client);
    this.showDeleteDialog.set(true);
  }

  onConfirmDelete() {
    const client = this.clientToDelete();
    if (!client?.id) return;

    this.clearClientToEditIfDeleted(client);
    this.clientService.deleteClient(client.id);
    this.notificationService.show('success', CLIENT_DELETED_SUCCESSFULLY);
    this.closeDeleteDialog();
  }

  onCancelDelete() {
    this.closeDeleteDialog();
  }

  onDetails(client: Client) {
    console.log('view =', client);
    this.clientToView.set(client);
    this.showDetailsDialog.set(true);
  }

  onCloseDetails() {
    this.showDetailsDialog.set(false);
    this.clientToView.set(null);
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
    if (client.id) {
      this.clientService.updateClient(client.id, client);
      this.canClear.set(true);
      this.notificationService.show('success', CLIENT_UPDATED_SUCCESSFULLY);
      return;
    }

    const response = this.clientService.createClient(client);

    if (response.success) {
      this.canClear.set(true);
      this.notificationService.show('success', response.message);
    } else {
      this.notificationService.show('error', response.message);
    }
  }

  private closeDeleteDialog() {
    this.showDeleteDialog.set(false);
    this.clientToDelete.set(null);
  }

  ngOnInit(): void {
    this.initialClients();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
