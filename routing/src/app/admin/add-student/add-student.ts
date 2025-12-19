import { Component } from '@angular/core';
import { StudentService } from '../../services/student';

@Component({
  standalone : false,
  selector: 'app-add-student',
  templateUrl: './add-student.html'
})
export class AddStudent {
  name = '';
  course = '';

  constructor(private studentService: StudentService) {} 

   addStudent() {
    const newStudent = { id: Date.now(), name: this.name, course: this.course };
    this.studentService.addStudent(newStudent);
    alert('Student Added Successfully!');
    this.name = '';
    this.course = '';
  }
}
