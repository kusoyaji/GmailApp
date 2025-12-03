import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Settings</h1>
      </div>

      <div class="settings-grid">
        <div class="settings-card">
          <h2>Profile</h2>
          <p>Manage your personal information and account details.</p>
          <button class="btn-secondary">Edit Profile</button>
        </div>

        <div class="settings-card">
          <h2>Notifications</h2>
          <p>Configure how you receive notifications from the app.</p>
          <button class="btn-secondary">Manage Notifications</button>
        </div>

        <div class="settings-card">
          <h2>Security</h2>
          <p>Update your password and security preferences.</p>
          <button class="btn-secondary">Security Settings</button>
        </div>

        <div class="settings-card">
          <h2>Connected Apps</h2>
          <p>Manage integrations with Gmail and other services.</p>
          <button class="btn-secondary">View Connections</button>
        </div>
      </div>
    </div>
  `,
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
