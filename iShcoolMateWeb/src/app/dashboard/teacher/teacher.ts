import { Component } from '@angular/core';

import { EmployeeRecords } from '../records/employee-records';

@Component({
  selector: 'app-teacher-directory',
  standalone: true,
  imports: [EmployeeRecords],
  template: '<app-employee-records></app-employee-records>'
})
export class Teacher {}
