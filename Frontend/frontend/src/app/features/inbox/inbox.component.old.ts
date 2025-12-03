import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-inbox',
  imports: [CommonModule],
  template: `
    <div class="inbox-container">
      <!-- Welcome Section -->
      <div class="welcome-section">
        <h1 class="welcome-title">
          Welcome back, {{ authService.currentUser()?.firstName }}! 👋
        </h1>
        <p class="welcome-subtitle">
          Your AI-powered email assistant is ready to help you stay organized.
        </p>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">📬</div>
          <div class="stat-content">
            <div class="stat-value">{{ totalEmails() }}</div>
            <div class="stat-label">Total Emails</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">✉️</div>
          <div class="stat-content">
            <div class="stat-value">{{ unreadEmails() }}</div>
            <div class="stat-label">Unread</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-content">
            <div class="stat-value">{{ pendingTasks() }}</div>
            <div class="stat-label">Pending Tasks</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-content">
            <div class="stat-value">{{ upcomingBills() }}</div>
            <div class="stat-label">Upcoming Bills</div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="section">
        <h2 class="section-title">Quick Actions</h2>
        <div class="quick-actions">
          <button class="action-button primary">
            <span class="action-icon">📝</span>
            <span class="action-text">Compose Email</span>
          </button>
          <button class="action-button">
            <span class="action-icon">🔍</span>
            <span class="action-text">Search Emails</span>
          </button>
          <button class="action-button">
            <span class="action-icon">📊</span>
            <span class="action-text">View Reports</span>
          </button>
          <button class="action-button">
            <span class="action-icon">🤖</span>
            <span class="action-text">AI Insights</span>
          </button>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="section">
        <h2 class="section-title">Recent Activity</h2>
        <div class="activity-list">
          @if (isLoading()) {
            <div class="loading-state">
              <div class="spinner"></div>
              <p>Loading your emails...</p>
            </div>
          } @else if (recentEmails().length === 0) {
            <div class="empty-state">
              <div class="empty-icon">📭</div>
              <h3>No emails yet</h3>
              <p>Your AI assistant is waiting for emails from your Gmail account.</p>
              <p class="empty-hint">
                Make sure your n8n workflow is set up to sync emails with this system.
              </p>
            </div>
          } @else {
            @for (email of recentEmails(); track email.id) {
              <div class="activity-item">
                <div class="activity-icon">
                  @if (email.isRead) {
                    <span>✅</span>
                  } @else {
                    <span class="unread-dot">●</span>
                  }
                </div>
                <div class="activity-content">
                  <div class="activity-header">
                    <span class="activity-sender">{{ email.sender }}</span>
                    <span class="activity-time">{{ formatDate(email.receivedAt) }}</span>
                  </div>
                  <div class="activity-subject">{{ email.subject }}</div>
                  <div class="activity-snippet">{{ getSnippet(email.body) }}</div>
                  @if (email.labels && email.labels.length > 0) {
                    <div class="activity-labels">
                      @for (label of email.labels; track label) {
                        <span class="label">{{ label }}</span>
                      }
                    </div>
                  }
                </div>
              </div>
            }
          }
        </div>
      </div>

      <!-- System Info -->
      <div class="info-banner">
        <div class="info-icon">ℹ️</div>
        <div class="info-content">
          <strong>How it works:</strong> This system stores and analyzes emails sent from your n8n workflow. 
          Make sure your workflow is configured to send email data to the webhook endpoint.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .inbox-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    /* Welcome Section */
    .welcome-section {
      margin-bottom: 32px;
    }

    .welcome-title {
      font-size: 32px;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0 0 8px 0;
    }

    .welcome-subtitle {
      font-size: 16px;
      color: var(--color-text-secondary);
      margin: 0;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: all 0.2s;
    }

    .stat-card:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
    }

    .stat-icon {
      font-size: 36px;
      width: 56px;
      height: 56px;
      background: var(--color-bg-secondary);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-content {
      flex: 1;
    }

    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: var(--color-text-primary);
      line-height: 1;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 14px;
      color: var(--color-text-secondary);
    }

    /* Section */
    .section {
      margin-bottom: 32px;
    }

    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--color-text-primary);
      margin: 0 0 16px 0;
    }

    /* Quick Actions */
    .quick-actions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .action-button {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--color-text-primary);
      cursor: pointer;
      transition: all 0.2s;
    }

    .action-button:hover {
      border-color: var(--color-primary);
      box-shadow: var(--shadow-sm);
    }

    .action-button.primary {
      background: var(--color-primary);
      color: white;
      border-color: var(--color-primary);
    }

    .action-button.primary:hover {
      background: #0052cc;
    }

    .action-icon {
      font-size: 20px;
    }

    /* Activity List */
    .activity-list {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 12px;
      overflow: hidden;
    }

    .activity-item {
      display: flex;
      gap: 16px;
      padding: 20px;
      border-bottom: 1px solid var(--color-border);
      cursor: pointer;
      transition: background 0.2s;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-item:hover {
      background: var(--color-bg-secondary);
    }

    .activity-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .unread-dot {
      color: var(--color-primary);
      font-size: 12px;
    }

    .activity-content {
      flex: 1;
      min-width: 0;
    }

    .activity-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }

    .activity-sender {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .activity-time {
      font-size: 12px;
      color: var(--color-text-tertiary);
    }

    .activity-subject {
      font-size: 14px;
      font-weight: 500;
      color: var(--color-text-primary);
      margin-bottom: 4px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .activity-snippet {
      font-size: 13px;
      color: var(--color-text-secondary);
      line-height: 1.5;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .activity-labels {
      display: flex;
      gap: 8px;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .label {
      font-size: 11px;
      font-weight: 500;
      padding: 4px 10px;
      background: var(--color-bg-secondary);
      color: var(--color-text-secondary);
      border-radius: 12px;
    }

    /* Loading State */
    .loading-state {
      padding: 60px 20px;
      text-align: center;
      color: var(--color-text-secondary);
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid var(--color-border);
      border-top-color: var(--color-primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 16px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Empty State */
    .empty-state {
      padding: 60px 20px;
      text-align: center;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      font-size: 20px;
      font-weight: 600;
      color: var(--color-text-primary);
      margin: 0 0 8px 0;
    }

    .empty-state p {
      font-size: 14px;
      color: var(--color-text-secondary);
      margin: 0 0 8px 0;
    }

    .empty-hint {
      font-size: 13px;
      color: var(--color-text-tertiary);
      font-style: italic;
    }

    /* Info Banner */
    .info-banner {
      display: flex;
      gap: 16px;
      padding: 16px 20px;
      background: #e3f2fd;
      border: 1px solid #90caf9;
      border-radius: 8px;
      margin-top: 32px;
    }

    .info-icon {
      font-size: 20px;
      flex-shrink: 0;
    }

    .info-content {
      font-size: 14px;
      color: #1565c0;
      line-height: 1.5;
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      .welcome-title {
        font-size: 24px;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .quick-actions {
        grid-template-columns: 1fr;
      }

      .activity-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
      }
    }
  `]
})
export class InboxComponent implements OnInit {
  readonly authService = inject(AuthService);

  readonly isLoading = signal(false);
  readonly totalEmails = signal(0);
  readonly unreadEmails = signal(0);
  readonly pendingTasks = signal(0);
  readonly upcomingBills = signal(0);
  readonly recentEmails = signal<any[]>([]);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    // TODO: Replace with actual API calls when implementing email/task services
    // For now, show empty state
    this.isLoading.set(true);
    
    setTimeout(() => {
      // Simulate API response
      this.totalEmails.set(0);
      this.unreadEmails.set(0);
      this.pendingTasks.set(0);
      this.upcomingBills.set(0);
      this.recentEmails.set([]);
      this.isLoading.set(false);
    }, 500);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  getSnippet(body: string): string {
    if (!body) return '';
    const plainText = body.replace(/<[^>]*>/g, '');
    return plainText.length > 120 ? plainText.substring(0, 120) + '...' : plainText;
  }
}
