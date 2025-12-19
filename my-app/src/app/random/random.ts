import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-random',
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class Random implements OnInit{
  randomNumber!: number;

  ngOnInit() {
    const numberObservable = new Observable<number>((observer) => {
      setInterval(() => {
        const num = Math.floor(Math.random() * 100);
        observer.next(num);
      }, 2000);
    });
    numberObservable.subscribe(num => {
      this.randomNumber = num;
    });
  }

}
