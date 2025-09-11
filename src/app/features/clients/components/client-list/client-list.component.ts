import { Component, input, output } from '@angular/core';
import { Client } from '../../../../interfaces/client';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.css',
})
export class ClientListComponent {
  clients = input<Client[]>([]);
  isLoading = input<boolean>(false);
  clientViewDeatils = output<Client>();
  clientEdit = output<Client>();
  clientDelete = output<Client>();

  onEdit(client: Client) {
    this.clientEdit.emit(client);
  }

  onDetails(client: Client) {
    this.clientViewDeatils.emit(client);
  }

  onDelete(client: Client) {
    this.clientDelete.emit(client);
  }
}
