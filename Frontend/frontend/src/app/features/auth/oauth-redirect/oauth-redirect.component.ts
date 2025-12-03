import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-oauth-redirect',
  imports: [CommonModule],
  template: `
    <div class="oauth-container">
      <div class="oauth-card">
        @if (error()) {
          <div class="error-content">
            <span class="error-icon">⚠️</span>
            <h2>Authentication Failed</h2>
            <p>{{ error() }}</p>
            <button class="btn btn-primary" (click)="goToLogin()">
              Back to Login
            </button>
          </div>
        } @else {
          <div class="loading-content">
            <div class="spinner"></div>
            <h2>Completing sign in...</h2>
            <p>Please wait while we set up your account</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .oauth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .oauth-card {
      background: white;
      border-radius: 16px;
      padding: 48px;
      width: 100%;
      max-width: 440px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      text-align: center;
    }

    .loading-content h2,
    .error-content h2 {
      font-size: 24px;
      font-weight: 600;
      color: #1a1a1a;
      margin: 24px 0 12px 0;
    }

    .loading-content p,
    .error-content p {
      font-size: 14px;
      color: #6c757d;
      margin: 0;
    }

    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid #f3f4f6;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error-icon {
      font-size: 48px;
      display: block;
      margin-bottom: 16px;
    }

    .error-content .btn {
      margin-top: 24px;
      padding: 12px 32px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .error-content .btn:hover {
      background: #5568d3;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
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
