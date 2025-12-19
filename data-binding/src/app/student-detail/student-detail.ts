import { Component } from '@angular/core';
import { Student } from '../student';
@Component({
  selector: 'app-student-detail',
  standalone: false,
  templateUrl: './student-detail.html',
  styleUrl: './student-detail.css'
})
export class StudentDetail {
  newStudent = '';

  constructor(private student: Student) {}

  addStudent() {
    if (this.newStudent.trim()) {
      this.student.addStudent(this.newStudent);
      this.newStudent = '';
    }
  }

}
