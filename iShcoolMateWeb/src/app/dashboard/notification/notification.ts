import { Component, inject } from '@angular/core';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  templateUrl: './notification.html'
})
export class Notifications {
  readonly auth = inject(AuthService);
  get notifications() { return this.auth.getNotifications(); }
  markRead(id: string): void { this.auth.markNotificationRead(id); }
}
