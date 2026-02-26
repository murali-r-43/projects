import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  if (sessionStorage.getItem('token')) {
    return true;
  } else {
    sessionStorage.clear();
    const router = inject(Router);
    // TODO: Later, toast not working here. root level provider needed?
    // const messageService = inject(MessageService);
    // messageService.add({ severity: 'warn', summary: 'Logged Out', detail: "You've been logged out unexpectedly. Please login again." });
    router.navigate(['/login']);
    return false;
  }
}