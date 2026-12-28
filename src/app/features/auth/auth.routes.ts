import {Routes} from '@angular/router';

export const authRoutes:Routes=[
  {
    path:"login",
    loadComponent: ()=> import('./pages/login/login').then(m=>m.Login)
  },
  {
    path:"signup",
    loadComponent: ()=> import('./pages/signup/signup').then(m=>m.Signup)
  },
  {
    path:"reset-password",
    loadComponent: ()=> import('./pages/reset-password/reset-password').then(m=>m.ResetPassword)
  },
  {
    path:"forgot-password",
    loadComponent: ()=> import('./pages/forgot-password/forgot-password').then(m=>m.ForgotPassword)
  }
];
