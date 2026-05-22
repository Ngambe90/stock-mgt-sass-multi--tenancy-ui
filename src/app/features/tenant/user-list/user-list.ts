import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Button } from "primeng/button";
import { Toast } from "primeng/toast";
import { TableModule } from "primeng/table";
import { PageResponseUserResponse, UserResponse } from '../../../api-services/models';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { UserService } from '../../../api-services/services';

@Component({
  selector: 'app-user-list',
  imports: [Button, Toast, TableModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
  providers: [MessageService]
})
export class UserList implements OnInit {

  protected users: UserResponse[]=[];
  private userPage: PageResponseUserResponse={};
  ngOnInit() {
    this.loadUsers();
  }

  constructor(
            private readonly router : Router,
            private cd:ChangeDetectorRef,
            private messageService: MessageService,
            private userService: UserService) {}
            
  loadUsers() {
    this.userService.getAllUsers({"0": 0, "10": 10}).subscribe({
      next:(response)=>{
        console.log("API RESPONSE => ", response);
        this.userPage=response;
        this.users=[...response.content || []] ;
        this.cd.detectChanges();
      },error:(err)=>{
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load users'});
      }
    });
  }

  addUser() {
    this.router.navigate(['/app/manage-user']);
}

editUser(id: string) {
 this.router.navigate(['/app/manage-user', id]);
}


  deleteUser(id: string) {
throw new Error('Method not implemented.');
}
}
