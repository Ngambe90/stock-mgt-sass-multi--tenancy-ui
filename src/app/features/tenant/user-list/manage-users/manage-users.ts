import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Select } from "primeng/select";
import { FloatLabel } from "primeng/floatlabel";
import { ValidationError } from '../../../../api-services/models/validation-error';
import { UserService } from '../../../../api-services/services';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { UserRequest, UserResponse } from '../../../../api-services/models';
import { FormsModule } from '@angular/forms';
import { Button } from "primeng/button";
import { lastValueFrom } from 'rxjs/internal/lastValueFrom';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-manage-users',
  imports: [Select, FloatLabel, FormsModule, Button, InputTextModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.scss',
  providers: [MessageService]
})
export class ManageUsers implements OnInit {

  private validationErrors: Array<ValidationError>=[];
  userRequest : UserRequest={
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    role: 'ROLE_USER',
    username: ''
  };
  users:UserResponse[] = [];
  protected userId  : string | null = null;
  selectedRole: UserRequest['role'] | null = null;
 roles: Array<{label: string, value: UserRequest['role']}> = [
  {label: 'Company Admin', value: 'ROLE_COMPANY_ADMIN'},
  {label: 'Administrator', value: 'ROLE_ADMINISTRATOR'},
  {label: 'User', value: 'ROLE_USER'},
  {label: 'Sale Operator', value: 'ROLE_SALE_OPERATOR'},
];

constructor(
  private readonly userService: UserService,
  private readonly router : Router,
  private readonly messageService: MessageService,
  private readonly activetedRoute: ActivatedRoute,
  private readonly cd: ChangeDetectorRef,
){}  

 ngOnInit() {
  this.loadUsers();
  this.userId = this.activetedRoute.snapshot.paramMap.get('userId');
  if(this.userId){
    this.loadUserById();
  }
 }


cancel() {
  this.router.navigate(['app','users']);
}
saveUser() {
  if(this.userId){
    this.updateUser();
  }else{
    this.createUser();
  }
}
createUser() {
 
  console.log('REQUEST BODY => ', this.userRequest);
  this.userService.creatUser({body:this.userRequest}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'User created successfully'});
      this.router.navigate(['app','users']);
    },
    error:(err)=>{
      console.log('REQUEST BODY => ', this.userRequest);
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to create user'});
      console.error('Error creating user', err);
    }
  });
}

updateUser() {
  
  this.userService.updatetUser({body:this.userRequest, 'user-id': this.userId as string}).subscribe({
    next:()=>{
      this.messageService.add({severity:'success', summary: 'Success', detail: 'User updated successfully'});
      this.router.navigate(['app','users']);
    },
    error:(err)=>{
      const errorResponse =JSON.parse(err.error as string) as {validationErrors: ValidationError[]};
      this.validationErrors = errorResponse.validationErrors || [];
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to update user'});
      console.error('Error updating user', err);
    }
  });
}

  getErrorMsg(field: string): string {
  
  return this.validationErrors.find(e=>e.field===field)?.message||'';
}
hasError(field: string): boolean {
  return this.validationErrors.some(e=>e.field === field);
}
private  loadUserById() {
  this.userService.getUserById({'user-id': this.userId as string}).subscribe({
    next:(response)=>{
      this.userRequest = {
        firstName: response.firstName||'',
        lastName: response.lastName||'',
        email: response.email||'',
        username: response.username||'',
        password: '',
        role: (response.role || 'ROLE_USER') as UserRequest['role'],
        
      }
      this.cd.detectChanges();
    },
    error:(err)=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load user details'});
      console.error('Error loading user details', err);
    }
  });
}    
private loadUsers() {
  this.userService.getAllUsers({'0': 0, '10': 100}).subscribe({
    next:(response)=>{
      console.log('API RESPONSE => ', response);
      this.users = response.content || [];
      this.cd.detectChanges();
    },
    error:(err)=>{
      this.messageService.add({severity:'error', summary: 'Error', detail: 'Failed to load users'});
      console.error('Error loading users', err);
    }
  });
}

}
