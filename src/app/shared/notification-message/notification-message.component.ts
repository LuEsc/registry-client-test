import { Component, computed, inject } from '@angular/core';
import { NotificationService } from './notification.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-notification-message',
  standalone: true,
  imports: [NgClass],
  templateUrl: './notification-message.component.html',
  styleUrl: './notification-message.component.css',
})
export class NotificationMessageComponent {
  private notificationService = inject(NotificationService);
  notification = computed(() => this.notificationService.notification());
}
