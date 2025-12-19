import { Component } from '@angular/core';
@Component({
  selector: 'app-greeting',
  standalone: false,
  templateUrl: './greeting.html',
  styleUrl: './greeting.css',
})
export class Greeting {
  message: string = "Welcome to Angular Services and Observables Example!";
}
