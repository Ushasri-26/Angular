import { Component, OnInit, OnDestroy} from '@angular/core';
import { Observable, Subscription } from 'rxjs';
// import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.css']
})
export class App{
}


//   title = 'Observable Demo';
//   numbers: number[] = [];
//   subscription!: Subscription;

//   ngOnInit() {
//     const numberObservable = new Observable<number>((observer) => {
//       let count = 1;
//       const interval = setInterval(() => {
//         observer.next(count++); // emit next value
//         if (count > 5) {
//           observer.complete(); // stop emitting after 5 values
//         }
//       }, 1000);

//       // cleanup when unsubscribed
//       return () => clearInterval(interval);
//     });

//     // ✅ Subscribe to the Observable
//     this.subscription = numberObservable.subscribe({
//       next: (value) => this.numbers.push(value),
//       complete: () => console.log('Observable completed 🎉')
//     });
//   }

//   ngOnDestroy() {
//     // ✅ Prevent memory leaks
//     this.subscription.unsubscribe();
//   }
// }














//   products: any[] = [];
//   errorMsg='';
 
//   constructor(private http: HttpClient) {}
//  ngOnInit() {
//     this.http.get<any[]>('/api/products').subscribe({
//       next: (data) => {
//         this.products = data;
//         console.log('✅ Products loaded:', data);
//       },
//       error: (err) => {
//         console.error('❌ Error fetching products:', err);
//         this.errorMsg = '⚠️ Failed to load products. Please check your connection.';
//       }
//     });
//}
