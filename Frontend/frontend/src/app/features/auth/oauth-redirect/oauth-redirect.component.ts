import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-oauth-redirect',
  imports: [CommonModule],
  template: `
    <div class="oauth-container">
      <!-- Background Shapes -->
      <div class="bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
      </div>

      <div class="oauth-card animate-scaleIn">
        @if (error()) {
          <div class="error-content">
            <div class="error-icon-wrapper">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2"/>
                <path d="M12 8v4M12 16h.01" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h2 class="error-title">Authentication Failed</h2>
            <p class="error-message">{{ error() }}</p>
            <button class="back-btn" (click)="goToLogin()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Back to Login</span>
            </button>
          </div>
        } @else {
          <div class="loading-content">
            <div class="loading-icon">
              <svg class="spinner" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0118.8-4.3M22 12.5a10 10 0 01-18.8 4.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h2 class="loading-title">Completing sign in...</h2>
            <p class="loading-message">Please wait while we set up your account</p>
            <div class="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    /* Container */
    .oauth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gradient-hero);
      padding: var(--spacing-xl);
      position: relative;
      overflow: hidden;
    }

    /* Background Shapes */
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

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-30px) rotate(5deg); }
    }

    /* Card */
    .oauth-card {
      position: relative;
      z-index: 1;
      background: white;
      border-radius: var(--radius-2xl);
      padding: var(--spacing-4xl) var(--spacing-2xl);
      width: 100%;
      max-width: 440px;
      box-shadow: var(--shadow-2xl);
      text-align: center;
    }

    /* Loading Content */
    .loading-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-lg);
    }

    .loading-icon {
      position: relative;
    }

    .spinner {
      stroke: var(--color-primary);
      animation: spin 2s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .loading-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .loading-message {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      margin: 0;
    }

    .loading-dots {
      display: flex;
      gap: var(--spacing-sm);
      margin-top: var(--spacing-md);
    }

    .loading-dots span {
      width: 8px;
      height: 8px;
      background: var(--color-primary);
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out;
    }

    .loading-dots span:nth-child(1) {
      animation-delay: -0.32s;
    }

    .loading-dots span:nth-child(2) {
      animation-delay: -0.16s;
    }

    @keyframes bounce {
      0%, 80%, 100% {
        transform: scale(0);
        opacity: 0.5;
      }
      40% {
        transform: scale(1);
        opacity: 1;
      }
    }

    /* Error Content */
    .error-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-lg);
    }

    .error-icon-wrapper {
      width: 80px;
      height: 80px;
      border-radius: var(--radius-full);
      background: var(--color-danger-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .error-icon-wrapper svg {
      stroke: var(--color-danger);
    }

    .error-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .error-message {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin: 0;
    }

    .back-btn {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      margin-top: var(--spacing-lg);
      padding: var(--spacing-md) var(--spacing-xl);
      background: var(--gradient-primary);
      color: white;
      border: none;
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
      box-shadow: var(--shadow-md);
    }

    .back-btn:hover {
      box-shadow: var(--shadow-lg), var(--shadow-glow);
      transform: translateY(-2px);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .oauth-card {
        padding: var(--spacing-2xl);
      }
    }
  `]
})
export class OAuthRedirectComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  error = signal<string>('');

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      const refreshToken = params['refreshToken'];
      const error = params['error'];

      if (error) {
        this.error.set(decodeURIComponent(params['message'] || 'Authentication failed'));
        return;
      }

      if (token && refreshToken) {
        this.authService.handleOAuthCallback(token, refreshToken);
      } else {
        this.error.set('Missing authentication tokens');
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
