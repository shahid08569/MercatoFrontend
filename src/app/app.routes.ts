import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/home/home').then((m) => m.Home)
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/login/login').then((m) => m.Login)
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./features/auth/register/register').then((m) => m.Register)
  },
    {
    path: 'admin',
    canActivate: [roleGuard(['SuperAdmin'])],
    loadComponent: () =>
      import('./features/admin/layout/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/pages/dashboard/admin-dashboard/admin-dashboard').then(
            (m) => m.AdminDashboard
          )
      },
      {
        path: 'homepage/categories',
        loadComponent: () =>
          import(
            './features/admin/pages/homepage-categories/admin-homepage-categories/admin-homepage-categories'
          ).then((m) => m.AdminHomepageCategories)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];