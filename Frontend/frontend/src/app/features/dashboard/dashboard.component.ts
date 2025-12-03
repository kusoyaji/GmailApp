import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <div class="dashboard-container">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <h1 class="logo">📧 Gmail AI</h1>
        </div>
        
        <nav class="sidebar-nav">
          <a routerLink="/inbox" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📬</span>
            <span class="nav-label">Inbox</span>
            @if (unreadCount() > 0) {
              <span class="badge">{{ unreadCount() }}</span>
            }
          </a>
          
          <a routerLink="/tasks" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">✅</span>
            <span class="nav-label">Tasks</span>
            @if (tasksCount() > 0) {
              <span class="badge">{{ tasksCount() }}</span>
            }
          </a>
          
          <a routerLink="/bills" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">💰</span>
            <span class="nav-label">Bills</span>
            @if (billsCount() > 0) {
              <span class="badge">{{ billsCount() }}</span>
            }
          </a>
          
          <a routerLink="/calendar" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📅</span>
            <span class="nav-label">Calendar</span>
          </a>
          
          <div class="nav-divider"></div>
          
          <a routerLink="/settings" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">⚙️</span>
            <span class="nav-label">Settings</span>
          </a>
        </nav>
      </aside>

      <!-- Main Content -->
      <div class="main-content">
        <!-- Topbar -->
        <header class="topbar">
          <div class="topbar-left">
            <h2 class="page-title">{{ pageTitle() }}</h2>
          </div>
          
          <div class="topbar-right">
            <div class="user-menu" (click)="toggleUserMenu()">
              <div class="user-avatar">
                @if (currentUser()?.profilePictureUrl) {
                  <img [src]="currentUser()?.profilePictureUrl" [alt]="currentUser()?.firstName" />
                } @else {
                  <span class="avatar-initials">{{ getUserInitials() }}</span>
                }
              </div>
              <div class="user-info">
                <span class="user-name">{{ currentUser()?.firstName }} {{ currentUser()?.lastName }}</span>
                <span class="user-email">{{ currentUser()?.email }}</span>
              </div>
              <span class="dropdown-icon">▼</span>
            </div>

            @if (showUserMenu()) {
              <div class="user-dropdown">
                <a routerLink="/settings" class="dropdown-item" (click)="closeUserMenu()">
                  <span>⚙️</span> Settings
                </a>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item" (click)="logout()">
                  <span>🚪</span> Logout
                </button>
              </div>
            }
          </div>
        </header>

        <!-- Page Content -->
        <div class="page-content">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      height: 100vh;
      background: var(--color-bg-secondary);
    }

    /* Sidebar */
    .sidebar {
      width: 260px;
      background: white;
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }

    .sidebar-header {
      padding: 24px 20px;
      border-bottom: 1px solid var(--color-border);
    }

    .logo {
      font-size: 20px;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0;
    }

    .sidebar-nav {
      padding: 16px 12px;
      flex: 1;
      overflow-y: auto;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 8px;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s;
      cursor: pointer;
      position: relative;
    }

    .nav-item:hover {
      background: var(--color-bg-secondary);
      color: var(--color-text-primary);
    }

    .nav-item.active {
      background: var(--color-primary);
      color: white;
    }

    .nav-icon {
      font-size: 18px;
      width: 20px;
      text-align: center;
    }

    .nav-label {
      flex: 1;
    }

    .badge {
      background: var(--color-danger);
      color: white;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 12px;
      min-width: 20px;
      text-align: center;
    }

    .nav-item.active .badge {
      background: rgba(255, 255, 255, 0.3);
    }

    .nav-divider {
      height: 1px;
      background: var(--color-border);
      margin: 16px 0;
    }

    /* Main Content */
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* Topbar */
    .topbar {
      height: 64px;
      background: white;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      flex-shrink: 0;
    }

    .topbar-left {
      flex: 1;
    }

    .page-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--color-text-primary);
      margin: 0;
    }

    .topbar-right {
      position: relative;
    }

    .user-menu {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .user-menu:hover {
      background: var(--color-bg-secondary);
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      overflow: hidden;
      background: var(--color-primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .user-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar-initials {
      color: white;
      font-size: 14px;
      font-weight: 600;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .user-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-text-primary);
      line-height: 1.2;
    }

    .user-email {
      font-size: 12px;
      color: var(--color-text-secondary);
      line-height: 1.2;
    }

    .dropdown-icon {
      font-size: 10px;
      color: var(--color-text-tertiary);
      transition: transform 0.2s;
    }

    .user-menu:hover .dropdown-icon {
      transform: translateY(2px);
    }

    .user-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 8px;
      box-shadow: var(--shadow-lg);
      min-width: 200px;
      padding: 8px 0;
      z-index: 1000;
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      font-size: 14px;
      color: var(--color-text-primary);
      text-decoration: none;
      cursor: pointer;
      background: none;
      border: none;
      width: 100%;
      text-align: left;
      transition: background 0.2s;
    }

    .dropdown-item:hover {
      background: var(--color-bg-secondary);
    }

    .dropdown-item span {
      font-size: 16px;
    }

    .dropdown-divider {
      height: 1px;
      background: var(--color-border);
      margin: 8px 0;
    }

    /* Page Content */
    .page-content {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      .sidebar {
        position: fixed;
        left: -260px;
        top: 0;
        bottom: 0;
        z-index: 1000;
        transition: left 0.3s;
      }

      .sidebar.open {
        left: 0;
      }

      .page-title {
        font-size: 18px;
      }

      .user-info {
        display: none;
      }

      .page-content {
        padding: 16px;
      }
    }
  `]
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly currentUser = this.authService.currentUser;
  readonly showUserMenu = signal(false);
  readonly unreadCount = signal(0);
  readonly tasksCount = signal(0);
  readonly billsCount = signal(0);

  pageTitle = computed(() => {
    const url = this.router.url;
    if (url.includes('/inbox')) return 'Inbox';
    if (url.includes('/tasks')) return 'Tasks';
    if (url.includes('/bills')) return 'Bills';
    if (url.includes('/calendar')) return 'Calendar';
    if (url.includes('/settings')) return 'Settings';
    return 'Dashboard';
  });

  getUserInitials(): string {
    const user = this.currentUser();
    if (!user) return '?';
    const first = user.firstName?.charAt(0) || '';
    const last = user.lastName?.charAt(0) || '';
    return (first + last).toUpperCase();
  }

  toggleUserMenu(): void {
    this.showUserMenu.update(show => !show);
  }

  closeUserMenu(): void {
    this.showUserMenu.set(false);
  }

  logout(): void {
    this.authService.logout();
  }
}
