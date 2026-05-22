import { Injectable } from '@angular/core';
import { LoginResponse } from '../../api-services/models';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  
constructor(private readonly router :Router) {}
  saveToken(loginResponse: LoginResponse): void {
    localStorage.setItem('token', loginResponse.accessToken!);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  removeToken(): void {
    localStorage.removeItem('token');
  }

 get userRole(): string {
    const token = this.getToken();
    if (token) {
      const jwthelper = new JwtHelperService();
      const decodedToken = jwthelper.decodeToken(token);
     return decodedToken['role'];
    }
    return '';
  }
   get userId(): string {
    const token = this.getToken();
    if (token) {
      const jwthelper = new JwtHelperService();
      const decodedToken = jwthelper.decodeToken(token);
     return decodedToken['sub'];
    }
    return '';
  }

  get isPlaformAdmin(): boolean {
    return this.userRole === 'ROLE_PLATFORM_ADMIN';
  }

  get isCompanyAdmin(): boolean {
    return this.userRole === 'ROLE_COMPANY_ADMIN';
  }

  get isUser(): boolean {
    return this.userRole === 'ROLE_USER';
  }
  get isAdministrator(): boolean {
    return this.userRole === 'ROLE_ADMINISTRATOR';
  }

  get isSaleOperator(): boolean {
    return this.userRole === 'ROLE_SALE_OPERATOR';
  }

  get isTenantUser():boolean{
    return this.isCompanyAdmin || this.isUser || this.isAdministrator || this.isSaleOperator;
  }
 async logout() {
    await this.router.navigate(['login']);
    localStorage.clear();
    
  }
  get isTokenValid(): boolean {
    const token = this.getToken();
    if (token) {
      const jwthelper = new JwtHelperService();
      const isExpired = jwthelper.isTokenExpired(token);
      if (isExpired) {
        this.logout();
        return false;
      }
      return true;
    }
    return false;
  }
}
