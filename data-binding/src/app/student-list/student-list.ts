import { Component } from '@angular/core';
import { Student } from '../student';
@Component({
  selector: 'app-student-list',
  standalone: false,
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  students: string[];

  constructor(private student: Student) {
    this.students = this.student.getStudents();
  }

}
