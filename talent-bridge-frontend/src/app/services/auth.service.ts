import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, AuthResponse, AuthUser, LoginRequest, RegisterRequest } from '../models/auth';

const ACCESS_TOKEN_KEY = 'tb_access_token';
const REFRESH_TOKEN_KEY = 'tb_refresh_token';
const USER_KEY = 'tb_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly base = `${environment.apiUrl}/api/auth`;

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(this.readStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  get currentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.base}/register`, request).pipe(
      map(res => res.data),
      tap(auth => this.storeSession(auth))
    );
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.base}/login`, request).pipe(
      map(res => res.data),
      tap(auth => this.storeSession(auth))
    );
  }

  refresh(): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.base}/refresh`, {
      refreshToken: this.getRefreshToken(),
    }).pipe(
      map(res => res.data),
      tap(auth => this.storeSession(auth))
    );
  }

  /**
   * OAuth2 callback (GitHub/LinkedIn): auth-service redirects the browser to
   * /oauth2/redirect with tokens as query params, but no user object. Store the tokens
   * first (the interceptor needs the access token on the request), then fetch /me.
   */
  completeOAuthLogin(accessToken: string, refreshToken: string): Observable<AuthUser> {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    return this.http.get<ApiResponse<AuthUser>>(`${this.base}/me`).pipe(
      map(res => res.data),
      tap(user => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.currentUserSubject.next(user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSubject.next(null);
  }

  private storeSession(auth: AuthResponse): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, auth.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, auth.refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(auth.user));
    this.currentUserSubject.next(auth.user);
  }

  private readStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}
