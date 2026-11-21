import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { MemberSessionStore } from './member-session.store';

export const memberAuthInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(MemberSessionStore).getAccessToken();
  if (!token || !request.url.startsWith(environment.apiUrl)) {
    return next(request);
  }
  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
