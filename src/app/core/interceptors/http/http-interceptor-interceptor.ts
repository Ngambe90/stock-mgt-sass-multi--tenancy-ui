import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from '../../token/token-service';

export const httpInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const tokenService = inject(TokenService);
  let authReq = req;
  const token = tokenService.getToken();
  if(token){
    authReq = req.clone({
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      }) 
    });
    return next(authReq);
  }
  return next(req);
};
