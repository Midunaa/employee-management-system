import { Routes } from '@angular/router';
import {Login} from './login/login';
import {Employees} from './employees/employees';
import {EmployeeForm} from './employee-form/employee-form';
// @ts-ignore
import {authGuard} from './auth.guard';

export const routes: Routes = [
  {path: 'login', component: Login},
  {path: 'employees', component: Employees, canActivate: [authGuard]},
  {path: 'add', component: EmployeeForm, canActivate: [authGuard]},
  {path: 'edit/:id', component: EmployeeForm, canActivate: [authGuard]},
  {path:'', redirectTo: 'login', pathMatch: 'full'}
];
