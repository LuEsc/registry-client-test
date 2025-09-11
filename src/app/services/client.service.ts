import { Client } from './../interfaces/client';
import { Injectable, signal } from '@angular/core';
import { generateId } from '../utils/id-generator';
import { LocalStorageUtil } from '../utils/local-storage';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private readonly STORAGE_KEY = 'clients';
  private readonly ID_PREFIX = 'client-';
  private clientsSignal = signal<Client[]>([]);

  // get all clients
  public getClients(): Client[] {
    return this.clientsSignal();
  }

  // save client
  public saveClient(clientData: Omit<Client, 'id'>): Client {
    const newClient: Client = {
      id: generateId(this.ID_PREFIX),
      ...clientData,
    };

    console.log(generateId(this.ID_PREFIX));
    console.log(newClient);
    const currentClients = this.clientsSignal();
    const updatedClients = [...currentClients, newClient];

    this.updateClients(updatedClients);
    return newClient;
  }

  // update Client
  updateClient(
    id: string,
    clientData: Partial<Omit<Client, 'id'>>
  ): Client | null {
    const currentClients = this.clientsSignal();
    const clientIndex = currentClients.findIndex((c) => c.id === id);

    if (clientIndex === -1) {
      return null; // client not found
    }

    const updatedClient = { ...currentClients[clientIndex], ...clientData };
    const updatedClients = [...currentClients];
    updatedClients[clientIndex] = updatedClient;

    this.updateClients(updatedClients);
    return updatedClient;
  }

  // delete client using id
  deleteClient(id: string): boolean {
    const currentClients = this.clientsSignal();
    const filteredClients = currentClients.filter((c) => c.id !== id);

    if (filteredClients.length === currentClients.length) {
      return false; // Client not found
    }

    this.updateClients(filteredClients);
    return true;
  }

  // clear all clients
  clearAllClients(): void {
    this.updateClients([]);
  }

  loadClients(): void {
    const savedClients = LocalStorageUtil.get<Client[]>(this.STORAGE_KEY);

    if (savedClients && savedClients.length > 0) {
      this.clientsSignal.set(savedClients);
    } else {
      this.updateClients([]);
    }
  }

  // update list of clients for the signal and localstorage
  private updateClients(clients: Client[]): void {
    this.clientsSignal.set(clients);
    LocalStorageUtil.save(this.STORAGE_KEY, clients);
  }
}
