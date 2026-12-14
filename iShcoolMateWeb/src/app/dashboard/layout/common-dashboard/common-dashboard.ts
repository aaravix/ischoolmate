import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService, SchoolRole, getSchoolRoleLabel } from '../../auth/auth.service';

interface MenuItem {
  label: string;
  path: string;
  icon: string;
  minimumRole: SchoolRole;
}

@Component({
  selector: 'app-common-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './common-dashboard.html',
  styleUrl: './common-dashboard.css'
})
export class CommonDashboard {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  menuOpen = false;

  readonly menu: MenuItem[] = [
    { label: 'Overview', path: '/dashboard', icon: '⌂', minimumRole: 'STUDENT' },
    { label: 'Administration', path: '/dashboard/admin', icon: '▦', minimumRole: 'ADMINISTRATOR' },
    { label: 'Add student or staff', path: '/dashboard/register', icon: '+', minimumRole: 'ADMINISTRATOR' },
    { label: 'Students', path: '/dashboard/students', icon: '♙', minimumRole: 'STUDENT' },
    { label: 'Teachers', path: '/dashboard/teachers', icon: '♧', minimumRole: 'SCHOOL_SUPERVISOR' },
    { label: 'Staff', path: '/dashboard/staff', icon: '♙', minimumRole: 'SCHOOL_SUPERVISOR' },
    { label: 'Attendance', path: '/dashboard/attendance', icon: '✓', minimumRole: 'STUDENT' },
    { label: 'Assignments', path: '/dashboard/assignments', icon: '▤', minimumRole: 'STUDENT' },
    { label: 'Leave applications', path: '/dashboard/leave', icon: '▧', minimumRole: 'STUDENT' },
    { label: 'Messages', path: '/dashboard/messages', icon: '✉', minimumRole: 'STUDENT' },
    { label: 'Notifications', path: '/dashboard/notifications', icon: '◉', minimumRole: 'STUDENT' },
    { label: 'Reset passwords', path: '/dashboard/reset-password', icon: '↻', minimumRole: 'ADMINISTRATOR' }
  ];

  get visibleMenu(): MenuItem[] {
    return this.menu.filter(item => this.auth.hasRoleAccess(item.minimumRole));
  }

  get roleLabel(): string {
    return (this.auth.currentUser()?.roles ?? [])
      .map(getSchoolRoleLabel)
      .join(' · ');
  }

  get pageTitle(): string {
    const last = this.router.url.split('/').pop() ?? '';
    const item = this.menu.find(link => link.path.endsWith(`/${last}`));
    if (last === 'dashboard' || !last) return 'Overview';
    if (last === 'change-password') return 'Change password';
    return item?.label ?? 'Overview';
  }

  unreadCount(): number {
    return this.auth.getNotifications().filter(item => !item.read).length;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
