import { Component, OnInit} from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';
import { CustomValidator } from '../custom-validators';
@Component({
  selector: 'app-reactive-form',
  standalone: false,
  templateUrl: './reactive-form.html',
  styleUrls: ['./reactive-form.css']
})
export class ReactiveForm implements OnInit{
  userForm!: FormGroup;
  submitted = false;
  ngOnInit() {
    this.userForm = new FormGroup({
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        CustomValidator.noSpecialChars
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      age: new FormControl('', [
        Validators.required,
        CustomValidator.ageRange
      ])
    });
  }

  // ✅ getter for easy access in template
  get f() {
    return this.userForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.userForm.valid) {
      console.log('Form Submitted Successfully:', this.userForm.value);
    } else {
      console.log('Form Invalid');
    }
  }
}