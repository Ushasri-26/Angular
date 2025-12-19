import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../user';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  users: any[] = [];

  constructor(private user: User) {}
  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {
    // this.user.getUsers().subscribe(
  //     (res) => {
  //       this.users = res.data;
  //     },
  //     (error) => {
  //       console.error('Error fetching users:', error);
  //     }
  //   );
  // }
  this.user.getUsers().subscribe({
  next: (res) => {
    this.users = res.data;
  },
  error: (error) => {
    console.error('Error fetching users:', error);
  },
  complete: () => {
    console.log('Fetching completed');
  }
});
  }

}
