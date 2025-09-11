import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'info';

export interface NotificationMessage {
  type: NotificationType;
  text: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  notification = signal<NotificationMessage | null>(null);

  show(type: NotificationType, text: string): void {
    this.notification.set({ type, text });
    // auto-hide después de 3s
    setTimeout(() => this.clear(), 3000);
  }

  clear(): void {
    this.notification.set(null);
  }
}
