import { Routes } from '@angular/router';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { adminGuard, dashboardGuard } from './dashboard/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home')
        .then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login')
        .then(m => m.Login)
  },
  {
    path: 'dashboard',
    canActivate: [dashboardGuard],
    loadComponent: () => import('./dashboard/layout/common-dashboard/common-dashboard')
      .then(m => m.CommonDashboard),
    children: [
      {
        path: '',
        loadComponent: () => import('./dashboard/dashboard-home/dashboard-home')
          .then(m => m.DashboardHome)
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./dashboard/admin/admin-dashboard')
          .then(m => m.AdminDashboard)
      },
      {
        path: 'register',
        canActivate: [adminGuard],
        loadComponent: () => import('./dashboard/register/register')
          .then(m => m.RegisterUser)
      },
      {
        path: 'students',
        loadComponent: () => import('./dashboard/student/student')
          .then(m => m.StudentsPage)
      },
      {
        path: 'attendance',
        loadComponent: () => import('./dashboard/attendance/attendance')
          .then(m => m.AttendancePage)
      },
      {
        path: 'assignments',
        loadComponent: () => import('./dashboard/assignments/assignments')
          .then(m => m.AssignmentsPage)
      },
      {
        path: 'leave',
        loadComponent: () => import('./dashboard/leave/leave')
          .then(m => m.LeavePage)
      },
      {
        path: 'messages',
        loadComponent: () => import('./dashboard/message/message')
          .then(m => m.MessagesPage)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./dashboard/notification/notification')
          .then(m => m.Notifications)
      },
      {
        path: 'change-password',
        loadComponent: () => import('./dashboard/change-password/change-password')
          .then(m => m.ChangePassword)
      },
      {
        path: 'reset-password',
        canActivate: [adminGuard],
        loadComponent: () => import('./dashboard/reset-password/reset-password')
          .then(m => m.ResetPassword)
      },
      {
        path: 'teachers',
        canActivate: [adminGuard],
        loadComponent: () => import('./dashboard/teacher/teacher')
          .then(m => m.Teacher)
      },
      {
        path: 'staff',
        canActivate: [adminGuard],
        loadComponent: () => import('./dashboard/staff/staff')
          .then(m => m.Staff)
      }
    ]
  },
  {
    path: 'forgot-password',
    component: ForgotPassword
  },
  {
    path: '**',
    redirectTo: ''
  }
];