import { Injectable, signal } from '@angular/core';
import { LoginResponse, MemberSessionProfile } from './member-models';

const ACCESS_TOKEN_KEY = 'kcdf_member_access_token';
const REFRESH_TOKEN_KEY = 'kcdf_member_refresh_token';
const PROFILE_KEY = 'kcdf_member_profile';

@Injectable({ providedIn: 'root' })
export class MemberSessionStore {
  readonly profile = signal<MemberSessionProfile | null>(this.readProfile());
  private readonly accessToken = signal(this.readStorage(ACCESS_TOKEN_KEY));
  private readonly refreshToken = signal(this.readStorage(REFRESH_TOKEN_KEY));

  getAccessToken(): string | null {
    return this.accessToken();
  }

  getRefreshToken(): string | null {
    return this.refreshToken();
  }

  isAuthenticated(): boolean {
    const token = this.accessToken();
    if (!token) {
      return false;
    }

    try {
      const encodedPayload = token.split('.')[1]?.replace(/-/g, '+').replace(/_/g, '/');
      if (!encodedPayload) {
        return false;
      }
      const paddedPayload = encodedPayload.padEnd(Math.ceil(encodedPayload.length / 4) * 4, '=');
      const bytes = Uint8Array.from(atob(paddedPayload), (character) => character.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes)) as { exp?: number };
      return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  saveSession(response: LoginResponse): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, response.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, response.refresh_token);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(response.profile));
    this.accessToken.set(response.access_token);
    this.refreshToken.set(response.refresh_token);
    this.profile.set(response.profile);
  }

  clearSession(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(PROFILE_KEY);
    this.accessToken.set(null);
    this.refreshToken.set(null);
    this.profile.set(null);
  }

  private readStorage(key: string): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  }

  private readProfile(): MemberSessionProfile | null {
    const savedProfile = this.readStorage(PROFILE_KEY);
    if (!savedProfile) {
      return null;
    }
    try {
      return JSON.parse(savedProfile) as MemberSessionProfile;
    } catch {
      console.error('Could not restore the saved member profile.');
      return null;
    }
  }
}
