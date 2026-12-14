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

  get isAdmin(): boolean { return this.auth.currentUser()?.roles.includes('ADMIN') ?? false; }
  get isParent(): boolean { return this.auth.currentUser()?.roles.includes('PARENT') ?? false; }
  get isStudent(): boolean { return this.auth.currentUser()?.roles.includes('STUDENT') ?? false; }
  get isTeacher(): boolean {
    const roles = this.auth.currentUser()?.roles ?? [];
    return roles.includes('TEACHER') || roles.includes('SUPERVISOR') || roles.includes('CLASS_INCHARGE');
  }
}
