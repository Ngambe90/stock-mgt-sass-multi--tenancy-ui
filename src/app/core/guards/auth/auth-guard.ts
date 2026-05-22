import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../../token/token-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = async (route, state) => {

  const tokenService = inject(TokenService);
  if(!tokenService.isTokenValid){
    await tokenService.logout();
  }
  return true;
};
