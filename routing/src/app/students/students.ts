import { Component} from '@angular/core';
import { StudentService} from '../services/student';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-students',
  templateUrl: './students.html'
})
export class Students {
  students: any[] = [];

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit() {
    this.students = this.studentService.getStudents();
  }
  viewDetails(id: number) {
    this.router.navigate(['/students', id]);
  }
}
