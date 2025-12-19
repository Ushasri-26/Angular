import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Students } from './students/students';
import { StudentDetails } from './student-details/student-details';
import { Admin } from './admin/admin';
import { AddStudent } from './admin/add-student/add-student';
import { ManageStudents } from './admin/manage-students/manage-students';
import { AuthGuard } from './guards/auth-guard'; 

const routes: Routes = [
{ path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'students', component: Students },
  { path: 'students/:id', component: StudentDetails },
  {
    path: 'admin',
    component: Admin,
    canActivate: [AuthGuard],
    children: [
      { path: 'add-student', component: AddStudent },
      { path: 'manage-students', component: ManageStudents },
    ]
  },

  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
