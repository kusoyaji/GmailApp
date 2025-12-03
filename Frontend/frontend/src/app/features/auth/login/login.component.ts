import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-container">
      <!-- Background Elements -->
      <div class="bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>

      <div class="login-content">
        <!-- Branding Section -->
        <div class="brand-section animate-fadeIn">
          <div class="brand-logo">
            <div class="logo-icon">✉️</div>
          </div>
          <h1 class="brand-title">Smart. Focused. Email.</h1>
          <p class="brand-description">
            AI-powered email assistant designed to help you stay organized and focused on what matters most.
          </p>
        </div>

        <!-- Login Card -->
        <div class="login-card animate-slideUp">
          <div class="card-header">
            <h2 class="card-title">Welcome back</h2>
            <p class="card-subtitle">Sign in to continue to your inbox</p>
          </div>

          @if (errorMessage()) {
            <div class="alert-error animate-slideDown">
              <span class="alert-icon">⚠️</span>
              <span class="alert-message">{{ errorMessage() }}</span>
            </div>
          }

          <!-- Google Sign-in (Primary) -->
          <button 
            type="button" 
            class="btn btn-google-primary" 
            (click)="signInWithGoogle()"
            [disabled]="isLoading()"
          >
            <svg class="google-icon" viewBox="0 0 24 24" width="20" height="20">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div class="divider">
            <span class="divider-text">or sign in with email</span>
          </div>

          <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="login-form">
            <div class="form-field">
              <label for="email" class="field-label">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="credentials.email"
                required
                email
                placeholder="name@company.com"
                class="field-input"
                [disabled]="isLoading()"
              />
            </div>

            <div class="form-field">
              <div class="field-label-row">
                <label for="password" class="field-label">Password</label>
                <a href="#" class="field-link">Forgot password?</a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                [(ngModel)]="credentials.password"
                required
                minlength="6"
                placeholder="Enter your password"
                class="field-input"
                [disabled]="isLoading()"
              />
            </div>

            <button 
              type="submit" 
              class="btn btn-primary" 
              [disabled]="!loginForm.valid || isLoading()"
            >
              @if (isLoading()) {
                <span class="btn-spinner"></span>
                <span>Signing in...</span>
              } @else {
                <span>Sign in</span>
                <svg class="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              }
            </button>
          </form>

          <div class="card-footer">
            <p class="footer-text">
              New to Spark? <a routerLink="/signup" class="footer-link">Create an account</a>
            </p>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-badges animate-fadeIn">
          <div class="badge">🔒 Secure & Private</div>
          <div class="badge">⚡ Fast & Reliable</div>
          <div class="badge">🤖 AI-Powered</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Main Container */
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gradient-hero);
      padding: var(--spacing-lg);
      position: relative;
      overflow: hidden;
    }

    /* Animated Background Shapes */
    .bg-shapes {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      overflow: hidden;
      opacity: 0.6;
    }

    .shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(40px);
    }

    .shape-1 {
      width: 400px;
      height: 400px;
      top: -100px;
      right: -100px;
      animation: float 20s ease-in-out infinite;
    }

    .shape-2 {
      width: 300px;
      height: 300px;
      bottom: -50px;
      left: -50px;
      animation: float 15s ease-in-out infinite reverse;
    }

    .shape-3 {
      width: 200px;
      height: 200px;
      top: 50%;
      left: 10%;
      animation: float 25s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-30px) rotate(5deg); }
    }

    /* Content Container */
    .login-content {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 480px;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-xl);
    }

    /* Brand Section */
    .brand-section {
      text-align: center;
      color: white;
    }

    .brand-logo {
      display: flex;
      justify-content: center;
      margin-bottom: var(--spacing-lg);
    }

    .logo-icon {
      width: 64px;
      height: 64px;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(20px);
      border-radius: var(--radius-2xl);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      box-shadow: var(--shadow-xl);
    }

    .brand-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-sm);
      letter-spacing: -0.5px;
    }

    .brand-description {
      font-size: var(--font-size-lg);
      opacity: 0.95;
      line-height: var(--line-height-relaxed);
      max-width: 420px;
      margin: 0 auto;
    }

    /* Login Card */
    .login-card {
      background: white;
      border-radius: var(--radius-2xl);
      padding: var(--spacing-2xl);
      box-shadow: var(--shadow-2xl);
      border: 1px solid rgba(255, 255, 255, 0.18);
    }

    .card-header {
      margin-bottom: var(--spacing-xl);
    }

    .card-title {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-xs) 0;
    }

    .card-subtitle {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      margin: 0;
    }

    /* Alert */
    .alert-error {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      background: var(--color-danger-light);
      border: 1px solid var(--color-danger);
      color: var(--color-danger);
      padding: var(--spacing-md);
      border-radius: var(--radius-lg);
      margin-bottom: var(--spacing-lg);
      font-size: var(--font-size-sm);
    }

    .alert-icon {
      font-size: 18px;
    }

    /* Buttons */
    .btn {
      width: 100%;
      padding: var(--spacing-md) var(--spacing-lg);
      border: none;
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-sm);
      position: relative;
      overflow: hidden;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-google-primary {
      background: white;
      color: var(--color-text-primary);
      border: 1.5px solid var(--color-border);
      box-shadow: var(--shadow-sm);
      margin-bottom: var(--spacing-lg);
    }

    .btn-google-primary:hover:not(:disabled) {
      background: var(--color-bg-secondary);
      border-color: var(--color-border-dark);
      box-shadow: var(--shadow-md);
      transform: translateY(-1px);
    }

    .google-icon {
      flex-shrink: 0;
    }

    .btn-primary {
      background: var(--gradient-primary);
      color: white;
      border: none;
      box-shadow: var(--shadow-md);
      margin-top: var(--spacing-md);
    }

    .btn-primary:hover:not(:disabled) {
      box-shadow: var(--shadow-lg), var(--shadow-glow);
      transform: translateY(-2px);
    }

    .btn-primary:active:not(:disabled) {
      transform: translateY(0);
    }

    .btn-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .btn-icon {
      transition: transform var(--transition-fast);
    }

    .btn-primary:hover .btn-icon {
      transform: translateX(2px);
    }

    /* Divider */
    .divider {
      display: flex;
      align-items: center;
      margin: var(--spacing-lg) 0;
      gap: var(--spacing-md);
    }

    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--color-border);
    }

    .divider-text {
      color: var(--color-text-tertiary);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      white-space: nowrap;
    }

    /* Form */
    .login-form {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-lg);
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-sm);
    }

    .field-label-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .field-label {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
    }

    .field-link {
      font-size: var(--font-size-sm);
      color: var(--color-primary);
      text-decoration: none;
      font-weight: var(--font-weight-medium);
    }

    .field-link:hover {
      text-decoration: underline;
    }

    .field-input {
      width: 100%;
      padding: var(--spacing-md);
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      transition: var(--transition-fast);
      background: white;
      color: var(--color-text-primary);
    }

    .field-input::placeholder {
      color: var(--color-text-tertiary);
    }

    .field-input:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgba(74, 95, 232, 0.1);
    }

    .field-input:disabled {
      background: var(--color-bg-secondary);
      cursor: not-allowed;
      opacity: 0.7;
    }

    /* Card Footer */
    .card-footer {
      margin-top: var(--spacing-lg);
      text-align: center;
    }

    .footer-text {
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      margin: 0;
    }

    .footer-link {
      color: var(--color-primary);
      text-decoration: none;
      font-weight: var(--font-weight-semibold);
    }

    .footer-link:hover {
      text-decoration: underline;
    }

    /* Trust Badges */
    .trust-badges {
      display: flex;
      justify-content: center;
      gap: var(--spacing-md);
      flex-wrap: wrap;
    }

    .badge {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      padding: var(--spacing-sm) var(--spacing-md);
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(20px);
      border-radius: var(--radius-full);
      color: white;
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      border: 1px solid rgba(255, 255, 255, 0.3);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .login-container {
        padding: var(--spacing-md);
      }

      .login-card {
        padding: var(--spacing-xl);
      }

      .brand-title {
        font-size: var(--font-size-3xl);
      }

      .brand-description {
        font-size: var(--font-size-base);
      }

      .card-title {
        font-size: var(--font-size-2xl);
      }

      .trust-badges {
        flex-direction: column;
        align-items: center;
      }

      .shape-1, .shape-2 {
        width: 250px;
        height: 250px;
      }
    }
  `]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  credentials = {
    email: '',
    password: ''
  };

  isLoading = signal(false);
  errorMessage = signal('');

  onSubmit(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/inbox']);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          error.error?.message || 'Invalid email or password'
        );
      }
    });
  }

  signInWithGoogle(): void {
    this.authService.initiateGoogleOAuth();
  }
}
