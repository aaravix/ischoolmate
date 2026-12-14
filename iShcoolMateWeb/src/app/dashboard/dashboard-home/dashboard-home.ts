import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.css'
})
export class DashboardHome {
  readonly auth = inject(AuthService);
  readonly students = this.auth.getStudentsForCurrentUser();
  readonly activeStudents = this.students.filter(student => student.status === 'Active');
  readonly pendingStudents = this.students.filter(student => student.status === 'Pending admission');

  get isAdmin(): boolean { return this.auth.hasRoleAccess('ADMINISTRATOR'); }
  get isParent(): boolean { return this.auth.hasRole('GUARDIAN'); }
  get isStudent(): boolean { return this.auth.hasRole('STUDENT'); }
  get isTeacher(): boolean {
    return this.auth.hasRole('TEACHER')
      || this.auth.hasRole('CLASS_INCHARGE')
      || this.auth.hasRole('SCHOOL_SUPERVISOR')
      || this.auth.hasRole('ACADEMIC_SUPERVISOR');
  }
}
