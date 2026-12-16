import { Routes } from '@angular/router';
import { AuthLayou } from './layout/auth-layou/auth-layou';
import { LoginPage } from './pages/login-page/login-page';
import { RegiterPage } from './pages/regiter-page/regiter-page';
export const authRoutes: Routes = [
  {
    path: '',
    component: AuthLayou,
    children: [
      {
         path: 'login',
         component: LoginPage,
       },
             {
         path: 'register',
         component: RegiterPage,
       },
             {
         path: '**',
         redirectTo: 'login',
       },
    ]
  }
];
export default authRoutes;
