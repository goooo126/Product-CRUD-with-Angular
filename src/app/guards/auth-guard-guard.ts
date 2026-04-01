import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuardGuard: CanActivateFn = (route, state) => {
  let auth = inject(AuthService);
  let router = inject(Router);
  let flag: boolean = auth.isLoggedIn();

  if (flag) {
    return flag;
  }

  router.navigate(['/login']);
  return flag;
};
