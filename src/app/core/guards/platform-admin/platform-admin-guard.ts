import { CanActivateFn } from '@angular/router';
import { TokenService } from '../../token/token-service';
import { inject } from '@angular/core';

export const platformAdminGuard: CanActivateFn = async (route, state) => {

   const tokenService = inject(TokenService);
   if(!tokenService.isPlaformAdmin){
    await tokenService.logout();
    return false;
   }
  return true;
};
