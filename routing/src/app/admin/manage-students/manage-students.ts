import { Component } from '@angular/core';
import { StudentService} from '../../services/student';

@Component({
  standalone: false,
  selector: 'app-manage-students',
  templateUrl: './manage-students.html'
})
export class ManageStudents {
  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.students = this.studentService.getStudents();
  }
}
