import { Component, Input } from '@angular/core';
import { TenantRegisterRequest } from '../../../api-services/models';
import { Toast } from 'primeng/toast';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { ValidationError } from '../../../api-services/models/validation-error';
import { MessageService } from 'primeng/api';
import { Divider } from 'primeng/divider';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../../api-services/services';
import { ErrorResponse } from '../../../api-services/models/error-response';

@Component({
  selector: 'app-register',
  imports: [Toast,Button, InputText, FormsModule, FloatLabel, Divider],
  templateUrl: './register.html',
  styleUrl: './register.scss',
   providers:[MessageService]
})
export class Register {


  registerRequest :TenantRegisterRequest = {
    adminEmail: '',
    adminFullName: '',
    adminPassword: '',
    adminUsername: '',
    companyCode: '',
    companyName: '',
    email: ''
  }
  private validationErrors: Array<ValidationError>=[];
  constructor(private readonly router:Router,
              private readonly messageService:MessageService,
              private readonly authService:AuthenticationService) {}

  navigateToLogin() {
    this.router.navigate(['login']);
}
register() {
this.authService.register({body:this.registerRequest}).subscribe({
  next:()=>{
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Registration successful, you can now login' });
    this.router.navigate([""]);
  },
  error:(err)=>{
    const errorResponse = JSON.parse(err.error as string) as ErrorResponse;
    this.validationErrors = errorResponse.validationErrors || [];
     this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please check the form for errors' });
  }
});
}

getErrorMsg(fieldName: string): string {
  
  return this.validationErrors.find(e=>e.field===fieldName)?.message ||'';
}
hasError(fieldName  : string): boolean {
  return this.validationErrors.some(e=>e.field === fieldName);
}

}
