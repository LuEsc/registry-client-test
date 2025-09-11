import { Routes } from '@angular/router';
import { ClientManagementComponent } from './features/clients/client-management/client-management.component';

export const appRoutes: Routes = [
  { path: '', component: ClientManagementComponent }, // ruta por defecto
  { path: '**', redirectTo: '' },
];
