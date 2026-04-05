import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (authService.currentUser) {
    return true; // Logged in, allow access
  }
  return inject(Router).navigate(['/login']); // Not logged in, kick to login screen
};
