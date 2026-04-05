import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { loginGuard } from './core/guards/login-guard';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { LoginComponent } from './pages/login/login';

export const routes: Routes = [
  {path:'login', component: LoginComponent},
  {
    path:'',
    component: DashboardLayout,
    canActivate: [loginGuard],
    children: [
      {
        path:'dashboard', loadComponent: ()=> import('./pages/dashboard/dashboard').then(m=>m.Dashboard)
      },
      {path:'admin',
        canActivate:[authGuard],
        loadComponent:()=>import('./pages/admin/admin').then(m=>m.Admin)
      },
      {path:'', redirectTo:'dashboard', pathMatch:'full'}

    ]
  },
  {path:'**', redirectTo: 'login'}
];
