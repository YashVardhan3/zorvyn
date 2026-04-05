import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Use activeRole instead of currentRole so the Admin's "View As" toggle actually hides pages
  if (authService.activeRole === 'Admin') {
    return true;
  }

  router.navigate(['/dashboard']);
  return false;
};
