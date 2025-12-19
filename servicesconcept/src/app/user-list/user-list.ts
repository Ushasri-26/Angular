import { Component ,OnInit} from '@angular/core';
import { User } from '../user';
@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit{
  users: any[]=[];
  constructor(private user:User) {}
  ngOnInit(): void {
    this.user.getUsers().subscribe({
      next: (response) => {
        this.users = response.data;
      },
      error:(error)=>{
        console.log('Error fetching users:',error);
      }
  });
  }
}
