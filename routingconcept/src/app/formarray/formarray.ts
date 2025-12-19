import { Component ,OnInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
@Component({
  selector: 'app-formarray',
  standalone: false,
  templateUrl: './formarray.html',
  styleUrl: './formarray.css',
})
export class Formarray implements OnInit{
  userForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [null, [Validators.required, Validators.min(18), Validators.max(60)]],
      skills: this.fb.array([
        this.fb.control('', Validators.required)
      ])
    });
  }

  get skills() {
    return this.userForm.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(this.fb.control('', Validators.required));
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  onSubmit() {
    this.submitted = true;
    console.log('Form Data:', this.userForm.value);
  }

}
