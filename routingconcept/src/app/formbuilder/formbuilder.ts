import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-formbuilder',
  standalone: false,
  templateUrl: './formbuilder.html',
  styleUrl: './formbuilder.css',
})
export class Formbuilder {
  userForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [null, [Validators.required, Validators.min(18), Validators.max(60)]]
    });
  }

  onSubmit() {
    this.submitted = true;
    console.log('Form Data:', this.userForm.value);
  }
}
