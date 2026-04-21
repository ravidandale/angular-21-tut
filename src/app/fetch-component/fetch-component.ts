import { Component } from '@angular/core';
import { FetchService } from '../services/fetch-service';
import { iUser } from '../interface/iUser';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-fetch-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './fetch-component.html',
  styleUrl: './fetch-component.css',
})
export class FetchComponent {
  users: iUser[] = [];
  selectedUser: iUser | undefined;
  constructor(private fetchService: FetchService) { }

  ngOnInit() {
    this.getUser();
    //  this.fetchService.fetchList().subscribe((data: iUser[]) => {
    //   console.log(data);
    //   console.log("ftech component work");

    //   this.users = data; 

    // });


  }
  getUser() {
    this.fetchService.fetchList().subscribe((data: iUser[]) => {
      console.log(data);
      this.users = data;

    })

  }

  addUser(user: iUser) {
    if (!this.selectedUser) {
      this.fetchService.postUser(user).subscribe((data: iUser) => {
        console.log(data);
        if (data) {
          this.getUser()
        }

      })

    } else {

      const userData={...user,id:this.selectedUser.id}
      this.fetchService.updateUser(userData).subscribe((data) => {
        if (data) {
          this.getUser()


        }

      })
    }
  }

  deleteUser(id: string) {
    this.fetchService.deleteUser(id).subscribe((data: iUser) => {
      console.log(data);
      if (data) {
        this.getUser();
      }
    })


  }

  selectUser(id: string) {
    this.fetchService.getSelectedUser(id).subscribe((data: iUser) => {
      console.log("Select user function called");

      console.log(data);
      this.selectedUser = data;

    })
  }
}