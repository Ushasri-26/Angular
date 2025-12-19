import { Component } from '@angular/core';
import { Message } from '../message';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-receiver',
  imports: [CommonModule],
  templateUrl: './receiver.html',
  styleUrl: './receiver.css'
})
export class Receiver {
  constructor(public msg:Message) {}

}
