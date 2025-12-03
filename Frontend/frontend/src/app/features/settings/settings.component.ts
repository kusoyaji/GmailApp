import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  imports: [CommonModule],
  template: `
    <div class="settings-container">
      <div class="settings-header">
        <h2 class="settings-title">Settings</h2>
      </div>

      <div class="settings-content">
        <div class="settings-grid">
          <div class="setting-card">
            <div class="card-icon" style="background: linear-gradient(135deg, #667EEA 0%, #764BA2 100%);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="card-title">Profile</h3>
            <p class="card-description">Manage your personal information and account details.</p>
            <button class="card-action-btn">Edit Profile</button>
          </div>

          <div class="setting-card">
            <div class="card-icon" style="background: linear-gradient(135deg, #F093FB 0%, #F5576C 100%);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="card-title">Notifications</h3>
            <p class="card-description">Configure how you receive notifications from the app.</p>
            <button class="card-action-btn">Manage Notifications</button>
          </div>

          <div class="setting-card">
            <div class="card-icon" style="background: linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3 class="card-title">Security</h3>
            <p class="card-description">Update your password and security preferences.</p>
            <button class="card-action-btn">Security Settings</button>
          </div>

          <div class="setting-card">
            <div class="card-icon" style="background: linear-gradient(135deg, #FA709A 0%, #FEE140 100%);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3 class="card-title">Connected Apps</h3>
            <p class="card-description">Manage integrations with Gmail and other services.</p>
            <button class="card-action-btn">View Connections</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
    }

    .settings-header {
      padding: var(--spacing-lg) var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
    }

    .settings-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      margin: 0;
    }

    .settings-content {
      flex: 1;
      overflow-y: auto;
      padding: var(--spacing-xl);
    }

    .settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--spacing-lg);
    }

    .setting-card {
      background: white;
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-lg);
      padding: var(--spacing-xl);
      transition: var(--transition-all);
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
    }

    .setting-card:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
      border-color: var(--color-border-dark);
    }

    .card-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-sm);
      box-shadow: var(--shadow-sm);
    }

    .card-title {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .card-description {
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin: 0;
      flex: 1;
    }

    .card-action-btn {
      padding: var(--spacing-sm) var(--spacing-lg);
      background: transparent;
      color: var(--color-primary);
      border: 1.5px solid var(--color-primary);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
    }

    .card-action-btn:hover {
      background: var(--color-primary);
      color: white;
      box-shadow: var(--shadow-sm);
    }

    @media (max-width: 768px) {
      .settings-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
  styles: [`
    .page-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      margin-bottom: 32px;
    }

    .page-header h1 {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0;
    }

    .settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .settings-card {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 24px;
    }

    .settings-card h2 {
      font-size: 18px;
      font-weight: 600;
      color: var(--color-text-primary);
      margin: 0 0 8px 0;
    }

    .settings-card p {
      font-size: 14px;
      color: var(--color-text-secondary);
      margin: 0 0 16px 0;
      line-height: 1.5;
    }

    .btn-secondary {
      padding: 8px 16px;
      background: white;
      color: var(--color-primary);
      border: 1px solid var(--color-primary);
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-secondary:hover {
      background: var(--color-primary);
      color: white;
    }
  `]
})
export class SettingsComponent {}
