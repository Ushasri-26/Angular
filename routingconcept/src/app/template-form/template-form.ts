import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-template-form',
  standalone: false,
  templateUrl: './template-form.html',
  styleUrls: ['./template-form.css']
})
export class TemplateForm {
  submitted = false;
  user = { name: '', email: '', age: '' };

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.user = form.value;
      this.submitted = true;
      form.reset();
    }
  }
}
