import { Routes } from '@angular/router';

import { adminGuard, dashboardGuard, supervisorGuard } from '../auth/auth.guard';

export const dashboardRoutes: Routes = [
  {
    path: 'dashboard',
    canActivate: [dashboardGuard],
    loadComponent: () => import('../layout/common-dashboard/common-dashboard')
      .then(m => m.CommonDashboard),
    children: [
      {
        path: '',
        loadComponent: () => import('../dashboard-home/dashboard-home')
          .then(m => m.DashboardHome)
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('../admin/admin-dashboard')
          .then(m => m.AdminDashboard)
      },
      {
        path: 'register',
        canActivate: [adminGuard],
        loadComponent: () => import('../register/register')
          .then(m => m.RegisterUser)
      },
      {
        path: 'students',
        loadComponent: () => import('../student/student')
          .then(m => m.StudentsPage)
      },
      {
        path: 'attendance',
        loadComponent: () => import('../attendance/attendance')
          .then(m => m.AttendancePage)
      },
      {
        path: 'assignments',
        loadComponent: () => import('../assignments/assignments')
          .then(m => m.AssignmentsPage)
      },
      {
        path: 'leave',
        loadComponent: () => import('../leave/leave')
          .then(m => m.LeavePage)
      },
      {
        path: 'messages',
        loadComponent: () => import('../message/message')
          .then(m => m.MessagesPage)
      },
      {
        path: 'notifications',
        loadComponent: () => import('../notification/notification')
          .then(m => m.Notifications)
      },
      {
        path: 'change-password',
        loadComponent: () => import('../change-password/change-password')
          .then(m => m.ChangePassword)
      },
      {
        path: 'reset-password',
        canActivate: [adminGuard],
        loadComponent: () => import('../reset-password/reset-password')
          .then(m => m.ResetPassword)
      },
      {
        path: 'teachers',
        canActivate: [supervisorGuard],
        loadComponent: () => import('../teacher/teacher')
          .then(m => m.Teacher)
      },
      {
        path: 'staff',
        canActivate: [supervisorGuard],
        loadComponent: () => import('../staff/staff')
          .then(m => m.Staff)
      }
    ]
  }
];
