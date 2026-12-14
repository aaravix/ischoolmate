import { Component } from '@angular/core';

import { Records } from '../records/records';

@Component({
  selector: 'app-messages-page',
  standalone: true,
  imports: [Records],
  template: '<app-records></app-records>'
})
export class MessagesPage {}
