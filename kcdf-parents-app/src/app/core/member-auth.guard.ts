import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { MemberSessionStore } from './member-session.store';

export const memberAuthGuard: CanActivateChildFn = (_route, state) => {
  const session = inject(MemberSessionStore);
  const router = inject(Router);
  if (session.isAuthenticated()) {
    return true;
  }
  session.clearSession();
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
