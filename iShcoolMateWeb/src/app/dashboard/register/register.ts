import { Component, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { AuthService, CanonicalSchoolRole, SCHOOL_ROLE_CATALOG } from '../auth/auth.service';
import { EmployeeRegistration } from './employee-registration';
import { StudentRegistration } from './student-registration';

type RegistrationTab = 'STUDENT' | 'EMPLOYEE';
type EmployeeRole = 'TEACHER' | 'ACCOUNTANT';

interface RegistrationTabOption {
  tab: RegistrationTab;
  label: string;
  routeRole: CanonicalSchoolRole;
}

@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [EmployeeRegistration, RouterLink, StudentRegistration],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterUser {
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  activeTab: RegistrationTab = this.getRegistrationTab(this.route.snapshot.queryParamMap.get('role'));

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.activeTab = this.getRegistrationTab(params.get('role'));
      });
  }

  get availableRoles(): CanonicalSchoolRole[] {
    return this.auth.getAssignableRoles();
  }

  get registrationTabs(): RegistrationTabOption[] {
    const roles = new Set(this.availableRoles);
    const tabs: RegistrationTabOption[] = [];
    if (roles.has('STUDENT')) {
      tabs.push({ tab: 'STUDENT', label: 'Student', routeRole: 'STUDENT' });
    }
    if (roles.has('TEACHER') || roles.has('ACCOUNTANT')) {
      tabs.push({
        tab: 'EMPLOYEE',
        label: 'Teacher / Staff',
        routeRole: this.employeeInitialRole
      });
    }
    return tabs;
  }

  get employeeInitialRole(): EmployeeRole {
    const roles = new Set(this.availableRoles);
    const requestedRole = this.route.snapshot.queryParamMap.get('role');
    if ((requestedRole === 'TEACHER' || requestedRole === 'ACCOUNTANT')
      && roles.has(requestedRole)) {
      return requestedRole;
    }
    return roles.has('TEACHER') ? 'TEACHER' : 'ACCOUNTANT';
  }

  private getRegistrationTab(role: string | null): RegistrationTab {
    return role === 'TEACHER' || role === 'ACCOUNTANT' ? 'EMPLOYEE' : 'STUDENT';
  }
}
