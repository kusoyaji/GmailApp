import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-inbox',
  imports: [CommonModule],
  template: `
    <div class="inbox-container">
      <!-- Inbox Header -->
      <div class="inbox-header">
        <div class="header-left">
          <h2 class="inbox-title">{{ currentView() }}</h2>
          <span class="email-count">{{ getEmailCount() }} emails</span>
        </div>
        <div class="header-actions">
          <button class="action-btn" title="Refresh">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0118.8-4.3M22 12.5a10 10 0 01-18.8 4.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="action-btn" title="Mark all as read">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <button class="action-btn" title="More options">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="12" cy="5" r="1" fill="currentColor"/>
              <circle cx="12" cy="19" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Smart Categories -->
      <div class="category-tabs">
        <button 
          class="category-tab" 
          [class.active]="currentView() === 'Smart Inbox'"
          (click)="currentView.set('Smart Inbox')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Smart Inbox</span>
        </button>
        <button 
          class="category-tab" 
          [class.active]="currentView() === 'Priority'"
          (click)="currentView.set('Priority')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Priority</span>
          @if (priorityCount() > 0) {
            <span class="tab-badge">{{ priorityCount() }}</span>
          }
        </button>
        <button 
          class="category-tab" 
          [class.active]="currentView() === 'Personal'"
          (click)="currentView.set('Personal')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Personal</span>
        </button>
        <button 
          class="category-tab" 
          [class.active]="currentView() === 'Newsletters'"
          (click)="currentView.set('Newsletters')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Newsletters</span>
        </button>
      </div>

      <!-- Email List -->
      <div class="email-list">
        @if (isLoading()) {
          <!-- Loading State -->
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Loading your emails...</p>
          </div>
        } @else if (getFilteredEmails().length === 0) {
          <!-- Empty State -->
          <div class="empty-state">
            <div class="empty-illustration">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="50" fill="#F8FAFC"/>
                <path d="M40 50h40M40 60h30M40 70h35" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 35h60v50H30z" stroke="#94A3B8" stroke-width="2" fill="none"/>
                <path d="M30 35l30 20 30-20" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3 class="empty-title">Your inbox is empty</h3>
            <p class="empty-description">
              @if (currentView() === 'Smart Inbox') {
                Start by connecting your email account to see your messages here.
              } @else if (currentView() === 'Priority') {
                Priority emails from your important contacts will appear here.
              } @else {
                No {{ currentView().toLowerCase() }} emails at the moment.
              }
            </p>
            <button class="empty-action-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Compose Email</span>
            </button>
          </div>
        } @else {
          <!-- Email Items -->
          @for (email of getFilteredEmails(); track email.id) {
            <div class="email-item" [class.unread]="!email.isRead" (click)="openEmail(email)">
              <!-- Checkbox -->
              <div class="email-checkbox">
                <input type="checkbox" (click)="$event.stopPropagation()" />
              </div>

              <!-- Star -->
              <button class="email-star" [class.starred]="email.isStarred" (click)="toggleStar(email, $event)">
                <svg width="16" height="16" viewBox="0 0 24 24" [attr.fill]="email.isStarred ? 'currentColor' : 'none'" stroke="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>

              <!-- Email Content -->
              <div class="email-content">
                <div class="email-main">
                  <div class="email-sender">{{ email.sender }}</div>
                  <div class="email-subject-line">
                    <span class="email-subject">{{ email.subject }}</span>
                    <span class="email-preview">{{ getEmailPreview(email.body) }}</span>
                  </div>
                </div>
                <div class="email-meta">
                  @if (email.hasAttachment) {
                    <svg class="attachment-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  }
                  <span class="email-time">{{ formatTime(email.receivedAt) }}</span>
                </div>
              </div>

              <!-- Hover Actions -->
              <div class="email-actions">
                <button class="action-icon-btn" title="Archive" (click)="archiveEmail(email, $event)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
                <button class="action-icon-btn" title="Delete" (click)="deleteEmail(email, $event)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
                <button class="action-icon-btn" title="Snooze" (click)="snoozeEmail(email, $event)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" stroke-width="2"/>
                    <path d="M12 6v6l4 2" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
            </div>
          }
        }
      </div>

      <!-- Floating Action Button -->
      <button class="fab">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 5v14M5 12h14" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    /* Container */
    .inbox-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: var(--radius-xl);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }

    /* Header */
    .inbox-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--spacing-lg) var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
      background: white;
    }

    .header-left {
      display: flex;
      align-items: baseline;
      gap: var(--spacing-md);
    }

    .inbox-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .email-count {
      font-size: var(--font-size-sm);
      color: var(--color-text-tertiary);
      font-weight: var(--font-weight-medium);
    }

    .header-actions {
      display: flex;
      gap: var(--spacing-xs);
    }

    .action-btn {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-md);
      background: transparent;
      border: none;
      color: var(--color-text-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-all);
    }

    .action-btn:hover {
      background: var(--color-bg-hover);
      color: var(--color-primary);
    }

    /* Category Tabs */
    .category-tabs {
      display: flex;
      gap: var(--spacing-xs);
      padding: var(--spacing-md) var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
      background: white;
      overflow-x: auto;
    }

    .category-tab {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-md);
      background: transparent;
      border: none;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-secondary);
      cursor: pointer;
      transition: var(--transition-all);
      white-space: nowrap;
    }

    .category-tab:hover {
      background: var(--color-bg-hover);
      color: var(--color-text-primary);
    }

    .category-tab.active {
      background: var(--gradient-card);
      color: var(--color-primary);
      font-weight: var(--font-weight-semibold);
    }

    .category-tab svg {
      flex-shrink: 0;
    }

    .tab-badge {
      background: var(--color-primary);
      color: white;
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      padding: 2px var(--spacing-sm);
      border-radius: var(--radius-full);
      min-width: 20px;
      text-align: center;
    }

    /* Email List */
    .email-list {
      flex: 1;
      overflow-y: auto;
      background: var(--color-bg-secondary);
    }

    /* Email Item */
    .email-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-md) var(--spacing-xl);
      background: white;
      border-bottom: 1px solid var(--color-border-light);
      cursor: pointer;
      transition: var(--transition-fast);
      position: relative;
    }

    .email-item:hover {
      background: var(--color-bg-hover);
    }

    .email-item.unread {
      background: #F8F9FF;
    }

    .email-item.unread .email-sender,
    .email-item.unread .email-subject {
      font-weight: var(--font-weight-semibold);
    }

    .email-checkbox {
      flex-shrink: 0;
    }

    .email-checkbox input[type="checkbox"] {
      width: 18px;
      height: 18px;
      border: 2px solid var(--color-border-dark);
      border-radius: var(--radius-xs);
      cursor: pointer;
    }

    .email-star {
      flex-shrink: 0;
      background: none;
      border: none;
      padding: 0;
      color: var(--color-text-tertiary);
      cursor: pointer;
      transition: var(--transition-fast);
    }

    .email-star:hover {
      color: var(--color-warning);
    }

    .email-star.starred {
      color: var(--color-warning);
    }

    .email-content {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--spacing-lg);
      min-width: 0;
    }

    .email-main {
      flex: 1;
      min-width: 0;
    }

    .email-sender {
      font-size: var(--font-size-sm);
      color: var(--color-text-primary);
      margin-bottom: 2px;
      font-weight: var(--font-weight-medium);
    }

    .email-subject-line {
      display: flex;
      gap: var(--spacing-sm);
      font-size: var(--font-size-sm);
      line-height: 1.4;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .email-subject {
      color: var(--color-text-primary);
      flex-shrink: 0;
    }

    .email-preview {
      color: var(--color-text-tertiary);
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .email-meta {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      flex-shrink: 0;
    }

    .attachment-icon {
      color: var(--color-text-tertiary);
    }

    .email-time {
      font-size: var(--font-size-xs);
      color: var(--color-text-tertiary);
      white-space: nowrap;
    }

    .email-actions {
      display: none;
      gap: var(--spacing-xs);
      flex-shrink: 0;
    }

    .email-item:hover .email-actions {
      display: flex;
    }

    .email-item:hover .email-meta {
      display: none;
    }

    .action-icon-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-md);
      background: white;
      border: 1px solid var(--color-border);
      color: var(--color-text-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-all);
    }

    .action-icon-btn:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
      box-shadow: var(--shadow-sm);
    }

    /* Loading State */
    .loading-state {
      padding: var(--spacing-4xl) var(--spacing-xl);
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
      margin: 0 auto var(--spacing-lg);
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Empty State */
    .empty-state {
      padding: var(--spacing-4xl) var(--spacing-xl);
      text-align: center;
      max-width: 400px;
      margin: 0 auto;
    }

    .empty-illustration {
      margin-bottom: var(--spacing-xl);
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .empty-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0 0 var(--spacing-sm) 0;
    }

    .empty-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin: 0 0 var(--spacing-xl) 0;
    }

    .empty-action-btn {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-sm);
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

    .empty-action-btn:hover {
      box-shadow: var(--shadow-lg), var(--shadow-glow);
      transform: translateY(-2px);
    }

    /* Floating Action Button */
    .fab {
      position: fixed;
      right: var(--spacing-xl);
      bottom: var(--spacing-xl);
      width: 56px;
      height: 56px;
      border-radius: var(--radius-full);
      background: var(--gradient-primary);
      border: none;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--shadow-lg);
      transition: var(--transition-all);
      z-index: 100;
    }

    .fab:hover {
      box-shadow: var(--shadow-xl), var(--shadow-glow);
      transform: scale(1.05);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .inbox-header {
        padding: var(--spacing-md) var(--spacing-lg);
      }

      .inbox-title {
        font-size: var(--font-size-lg);
      }

      .email-count {
        display: none;
      }

      .category-tabs {
        padding: var(--spacing-sm) var(--spacing-lg);
      }

      .email-item {
        padding: var(--spacing-md) var(--spacing-lg);
      }

      .email-checkbox {
        display: none;
      }

      .email-item:hover .email-actions {
        display: none;
      }

      .email-item:hover .email-meta {
        display: flex;
      }
    }
  `]
})
export class InboxComponent implements OnInit {
  readonly authService = inject(AuthService);

  readonly isLoading = signal(false);
  readonly currentView = signal('Smart Inbox');
  readonly priorityCount = signal(5);

  // Mock email data
  readonly mockEmails = signal([
    {
      id: '1',
      sender: 'Sarah Johnson',
      subject: 'Q4 Report Review',
      body: 'Hi team, I've attached the Q4 report for your review. Please let me know your thoughts by EOD.',
      receivedAt: new Date(Date.now() - 3600000).toISOString(),
      isRead: false,
      isStarred: true,
      hasAttachment: true,
      category: 'Priority'
    },
    {
      id: '2',
      sender: 'GitHub',
      subject: 'New pull request opened',
      body: 'john-doe opened a pull request in your repository feature/auth-system',
      receivedAt: new Date(Date.now() - 7200000).toISOString(),
      isRead: false,
      isStarred: false,
      hasAttachment: false,
      category: 'Personal'
    },
    {
      id: '3',
      sender: 'Marketing Weekly',
      subject: 'Top 10 Marketing Trends for 2024',
      body: 'Discover the latest marketing trends that will shape 2024...',
      receivedAt: new Date(Date.now() - 86400000).toISOString(),
      isRead: true,
      isStarred: false,
      hasAttachment: false,
      category: 'Newsletters'
    }
  ]);

  ngOnInit(): void {
    this.loadEmails();
  }

  private loadEmails(): void {
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
    }, 800);
  }

  getEmailCount(): number {
    return this.getFilteredEmails().length;
  }

  getFilteredEmails(): any[] {
    const view = this.currentView();
    const emails = this.mockEmails();
    
    if (view === 'Smart Inbox') return emails;
    return emails.filter(email => email.category === view);
  }

  getEmailPreview(body: string): string {
    return body.substring(0, 100);
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  openEmail(email: any): void {
    console.log('Opening email:', email);
  }

  toggleStar(email: any, event: Event): void {
    event.stopPropagation();
    email.isStarred = !email.isStarred;
  }

  archiveEmail(email: any, event: Event): void {
    event.stopPropagation();
    console.log('Archive email:', email);
  }

  deleteEmail(email: any, event: Event): void {
    event.stopPropagation();
    console.log('Delete email:', email);
  }

  snoozeEmail(email: any, event: Event): void {
    event.stopPropagation();
    console.log('Snooze email:', email);
  }
}
