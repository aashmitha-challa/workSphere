import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';

export const routes: Routes = [
  {
    path:'',
    redirectTo: 'login',
    pathMatch:'full'
  },
  {
    path:'',
    loadComponent:()=> import('./layouts/auth-layouts/auth-layouts').then(m=>m.AuthLayouts),
    children:[
      {
        path: '',
        loadChildren: () =>
          import('./features/auth/auth.routes')
            .then(m => m.authRoutes)
      }
    ]
  },
  {
    path:'**',
    redirectTo: 'login'
  }

];
