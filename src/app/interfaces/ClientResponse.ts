import { Client } from './client';

export interface ClientResponse {
  message: string;
  success: boolean;
  data?: Client;
}
