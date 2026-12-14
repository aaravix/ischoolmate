import { Component } from '@angular/core';

import { Records } from '../records/records';

@Component({
  selector: 'app-attendance-page',
  standalone: true,
  imports: [Records],
  template: '<app-records></app-records>'
})
export class AttendancePage {}
