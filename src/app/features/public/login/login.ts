import { Component, input, NgModule } from '@angular/core';
import { FloatLabel } from 'primeng/floatlabel';
import { InputText } from 'primeng/inputtext';
import { Button } from "primeng/button";
import { LoginRequest } from '../../../api-services/models';
import { FormsModule } from '@angular/forms';
import { AuthenticationService } from '../../../api-services/services';
import { body } from '@primeuix/themes/aura/card';
import { ValidationError } from '../../../api-services/models/validation-error';
import { ErrorResponse } from '../../../api-services/models/error-response';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { TokenService } from '../../../core/token/token-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [InputText, FloatLabel, Button, FormsModule, Toast],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  providers:[MessageService]
})
export class Login {

loginRequest: LoginRequest={username:'',password:''};
private validationErrors: Array<ValidationError>=[];
constructor(
  private readonly authService: AuthenticationService,
  private readonly messageService: MessageService,
  private readonly tokenService: TokenService,
  private readonly router: Router
) {}
login() {
  this.authService.login({body:this.loginRequest}).subscribe({
    next:(response)=>{
      this.tokenService.saveToken(response);
      this.navigateUser();
      console.log("login successful ",response);
    },
    error:(err)=>{
      const errorResponse = err.error as ErrorResponse;
      this.validationErrors = errorResponse.validationErrors || [];
       this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Login and / or password are incorrect' });
    } 
  });
}

navigateToRegister() {
  this.router.navigate(['register']);
}
getErrorMsg(username: string): string {
  
  return this.validationErrors.find(e=>e.field===username)?.message||'';
}
hasError(username: string): boolean {
  return this.validationErrors.some(e=>e.field === username);
}

private navigateUser(){
  if(this.tokenService.isPlaformAdmin){
    this.router.navigate(['administration']);
  }else if(this.tokenService.isCompanyAdmin || this.tokenService.isAdministrator || this.tokenService.isSaleOperator || this.tokenService.isUser){
    this.router.navigate(['app']);
  }
}
}
