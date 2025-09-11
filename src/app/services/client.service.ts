import { Client } from './../interfaces/client';
import { inject, Injectable, signal } from '@angular/core';
import { generateId } from '../utils/id-generator';
import { LocalStorageUtil } from '../utils/local-storage';
import { Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private http = inject(HttpClient);
  private readonly STORAGE_KEY = 'clients';
  private readonly JSON_PATH = 'assets/Clients.json';
  private readonly ID_PREFIX = 'client-';
  private clientsSignal = signal<Client[]>([]);

  // get all clients
  public getClients(): Client[] {
    return this.clientsSignal();
  }

  // save client
  public createClient(clientData: Client): Client {
    const newClient: Client = {
      ...clientData,
      id: generateId(this.ID_PREFIX),
    };

    console.log('newClient ID', generateId(this.ID_PREFIX));
    console.log(newClient);
    const currentClients = this.clientsSignal();
    const updatedClients = [...currentClients, newClient];

    this.updateClients(updatedClients);
    return newClient;
  }

  // update Client
  updateClient(id: string, clientData: Client): Client | null {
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

  loadClients(): Observable<Client[]> {
    // verify if clients are in localStorage
    const savedClients = LocalStorageUtil.get<Client[]>(this.STORAGE_KEY);
    if (savedClients && savedClients.length > 0) {
      return of(savedClients).pipe(
        tap((clients) => this.updateClients(clients))
      );
    }

    // load if no clients in localStorage
    return this.http
      .get<Client[]>(this.JSON_PATH)
      .pipe(tap((clients) => this.updateClients(clients)));
  }

  // update list of clients for the signal and localstorage
  private updateClients(clients: Client[]): void {
    this.clientsSignal.set(clients);
    LocalStorageUtil.save(this.STORAGE_KEY, clients);
  }
}
