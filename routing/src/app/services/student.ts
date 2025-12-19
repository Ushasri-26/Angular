import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students = [
    { id: 1, name: 'Usha', course: 'Angular' },
    { id: 2, name: 'Sri', course: 'Python' },
    { id: 3, name: 'Kiran', course: 'Java' }
  ];

  getStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    return this.students.find(s => s.id === id);
  }

  addStudent(student: any) {
    this.students.push(student);
  }
}
