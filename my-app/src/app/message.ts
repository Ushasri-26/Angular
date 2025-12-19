import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Message {
  private message = "Hello from Service!";
  getMessage() {
    return this.message;
  }
  setMessage(newMsg:string) {
    this.message = newMsg;
  }
}
