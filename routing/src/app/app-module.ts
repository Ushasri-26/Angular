import { NgModule} from '@angular/core';
import { BrowserModule} from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Students } from './students/students';
import { StudentDetails } from './student-details/student-details';
import { Admin } from './admin/admin';
import { AddStudent } from './admin/add-student/add-student';
import { ManageStudents } from './admin/manage-students/manage-students';
import { FormsModule } from '@angular/forms';
import { StudentService } from './services/student';

@NgModule({
  declarations: [
    App,
    Home,
    Students,
    StudentDetails,
    Admin,
    AddStudent,
    ManageStudents
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    StudentService,
  ],
  bootstrap: [App]
})
export class AppModule { }
