import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, LoginResponse } from './member-models';
import { MemberSessionStore } from './member-session.store';

@Injectable({ providedIn: 'root' })
export class MemberAuthService {
  private readonly http = inject(HttpClient);
  readonly session = inject(MemberSessionStore);

  login(credentials: { username: string; password: string }): Observable<LoginResponse> {
    return this.http
      .post<ApiResponse<LoginResponse>>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error(response.message ?? 'Unable to sign in.');
          }
          return response.data;
        }),
        tap((response) => this.session.saveSession(response)),
      );
  }

  logout(): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/auth/logout`, {
      refresh_token: this.session.getRefreshToken(),
    });
  }
}
