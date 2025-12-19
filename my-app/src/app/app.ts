import { Component} from '@angular/core';
import { Sender } from './sender/sender';
import { Receiver } from './receiver/receiver';
import { Random } from './random/random';
import { UserList } from './user-list/user-list';
@Component({
  selector: 'app-root',
  imports: [Sender,
            Receiver,
            Random,
            UserList
          ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
