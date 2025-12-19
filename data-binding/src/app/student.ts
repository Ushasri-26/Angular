import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Student {
  private students = ['Usha', 'Ravi', 'Priya', 'Manoj'];

  getStudents() {
    return this.students;
  }

  addStudent(name: string) {
    this.students.push(name);
  }
  
}
