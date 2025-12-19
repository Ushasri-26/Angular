import { Component} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../services/student';

@Component({
  standalone : false,
  selector: 'app-student-details',
  templateUrl: './student-details.html'
})
export class StudentDetails {
  student: any;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getStudentById(id);
  }
}
