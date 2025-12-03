import { Injectable, computed, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { AuthResponse, LoginRequest, SignupRequest, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  // Signals for reactive state
  private readonly userSignal = signal<User | null>(null);
  
  // Public computed signals
  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  constructor() {
    // Initialize user from storage only in browser
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = this.storage.getUser();
      const storedToken = this.storage.getToken();
      
      if (storedUser && storedToken) {
        this.userSignal.set(storedUser);
      }
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/login', credentials).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error))
    );
  }

  signup(data: SignupRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/auth/register', data).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(error => this.handleAuthError(error))
    );
  }

  logout(): void {
    this.storage.clear();
    this.userSignal.set(null);
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.storage.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    return this.api.post<AuthResponse>('/auth/refresh', { refreshToken }).pipe(
      tap(response => {
        this.storage.setToken(response.token);
        this.storage.setRefreshToken(response.refreshToken);
      }),
      catchError(error => {
        this.logout();
        return throwError(() => error);
      })
    );
  }

  getStoredToken(): string | null {
    return this.storage.getToken();
  }

  initiateGoogleOAuth(): void {
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  }

  handleOAuthCallback(token: string, refreshToken: string): void {
    console.log('OAuth Callback - Received tokens');
    console.log('OAuth Callback - Token preview:', token.substring(0, 30) + '...');
    
    // Store tokens
    this.storage.setToken(token);
    this.storage.setRefreshToken(refreshToken);
    
    console.log('OAuth Callback - Tokens stored, fetching user profile...');
    
    // Verify token was stored
    const storedToken = this.storage.getToken();
    console.log('OAuth Callback - Verified stored token:', storedToken ? 'Present' : 'Missing');
    
    // Small delay to ensure storage is ready
    setTimeout(() => {
      // Fetch user profile
      this.api.get<User>('/user/profile').subscribe({
        next: user => {
          console.log('OAuth Callback - User profile fetched:', user);
          this.storage.setUser(user);
          this.userSignal.set(user);
          console.log('OAuth Callback - Navigating to /inbox');
          this.router.navigate(['/inbox']);
        },
        error: (error) => {
          console.error('OAuth Callback - Failed to fetch user profile:', error);
          console.error('OAuth Callback - Error status:', error.status);
          console.error('OAuth Callback - Error message:', error.error?.message);
          this.logout();
        }
      });
    }, 100);
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.storage.setToken(response.token);
    this.storage.setRefreshToken(response.refreshToken);
    this.storage.setUser(response.user);
    this.userSignal.set(response.user);
  }

  private handleAuthError(error: any): Observable<never> {
    console.error('Authentication error:', error);
    return throwError(() => error);
  }
}
