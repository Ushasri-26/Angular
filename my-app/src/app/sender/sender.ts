import { Component } from '@angular/core';
import { Message } from '../message';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-sender',
  imports: [CommonModule,FormsModule],
  templateUrl: './sender.html',
  styleUrl: './sender.css'
})
export class Sender {
  newMessage='';
  constructor(private msg:Message) {}
  sendMessage() {
    this.msg.setMessage(this.newMessage);
  }

}
