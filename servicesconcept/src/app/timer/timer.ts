import { Component , OnInit} from '@angular/core';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-timer',
  standalone: false,
  templateUrl: './timer.html',
  styleUrl: './timer.css',
})
export class Timer implements OnInit{
  time=0;
  ngOnInit() {
    const timeObservable=new Observable<number>((observer)=>{
      let count=0;
      setInterval(()=>{
        count++;
        observer.next(count);
      },1000);
    });
    timeObservable.subscribe((val)=>{
      this.time=val;
    });
  }
}
