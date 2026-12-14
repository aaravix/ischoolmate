import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService, SchoolRole } from '../../auth/auth.service';

interface MenuItem {
  label: string;
  path: string;
  icon: string;
  roles: SchoolRole[];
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
    { label: 'Overview', path: '/dashboard', icon: '⌂', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Administration', path: '/dashboard/admin', icon: '▦', roles: ['ADMIN'] },
    { label: 'Add student or staff', path: '/dashboard/register', icon: '+', roles: ['ADMIN'] },
    { label: 'Students', path: '/dashboard/students', icon: '♙', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER'] },
    { label: 'Teachers', path: '/dashboard/teachers', icon: '♧', roles: ['ADMIN'] },
    { label: 'Staff', path: '/dashboard/staff', icon: '♙', roles: ['ADMIN'] },
    { label: 'Attendance', path: '/dashboard/attendance', icon: '✓', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Assignments', path: '/dashboard/assignments', icon: '▤', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Leave applications', path: '/dashboard/leave', icon: '▧', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Messages', path: '/dashboard/messages', icon: '✉', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Notifications', path: '/dashboard/notifications', icon: '◉', roles: ['ADMIN', 'SUPERVISOR', 'CLASS_INCHARGE', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Reset passwords', path: '/dashboard/reset-password', icon: '↻', roles: ['ADMIN'] }
  ];

  get visibleMenu(): MenuItem[] {
    const roles = this.auth.currentUser()?.roles ?? [];
    return this.menu.filter(item => item.roles.some(role => roles.includes(role)));
  }

  get roleLabel(): string {
    return (this.auth.currentUser()?.roles ?? [])
      .map(role => role.toLowerCase().replace('_', ' ').replace(/\b\w/g, char => char.toUpperCase()))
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
