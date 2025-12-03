import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ModalService } from '../../core/services/modal.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, RouterOutlet, FormsModule],
  template: `
    <div class="dashboard-container">
      <!-- Modern Sidebar -->\n      <aside class="sidebar" [class.collapsed]="sidebarCollapsed()">
        <div class="sidebar-header">
          <div class="brand">
            <div class="brand-icon">✉️</div>
            @if (!sidebarCollapsed()) {
              <span class="brand-name">Spark Mail</span>
            }
          </div>
          <button class="collapse-btn" (click)="toggleSidebar()" title="Toggle sidebar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 3L9 3M21 9L9 9M21 15L9 15M21 21L9 21M5 3L5 21" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <!-- Compose Button -->
        <div class="sidebar-section">
          <button class="compose-btn" (click)="openComposeModal()">
            <svg class="compose-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Compose</span>
            }
          </button>
        </div>

        <!-- Navigation -->
        <nav class="sidebar-nav">
          <a routerLink="/dashboard/inbox" routerLinkActive="active" class="nav-item" [title]="'Inbox'">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke-width="2"/>
              <path d="M22 6l-10 7L2 6" stroke-width="2" stroke-linecap="round"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span class="nav-label">Inbox</span>
              @if (unreadCount() > 0) {
                <span class="badge badge-primary">{{ unreadCount() }}</span>
              }
            }
          </a>

          <a routerLink="/dashboard/tasks" routerLinkActive="active" class="nav-item" [title]="'Tasks'">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 11l3 3L22 4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke-width="2" stroke-linecap="round"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span class="nav-label">Tasks</span>
              @if (tasksCount() > 0) {
                <span class="badge badge-info">{{ tasksCount() }}</span>
              }
            }
          </a>

          <a routerLink="/dashboard/bills" routerLinkActive="active" class="nav-item" [title]="'Bills'">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M19 5H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2z" stroke-width="2"/>
              <path d="M16 2v4M8 2v4M3 10h18" stroke-width="2" stroke-linecap="round"/>
              <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span class="nav-label">Bills</span>
              @if (billsCount() > 0) {
                <span class="badge badge-warning">{{ billsCount() }}</span>
              }
            }
          </a>

          <a routerLink="/dashboard/calendar" routerLinkActive="active" class="nav-item" [title]="'Calendar'">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke-width="2"/>
              <path d="M16 2v4M8 2v4M3 10h18" stroke-width="2" stroke-linecap="round"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span class="nav-label">Calendar</span>
            }
          </a>

          <div class="nav-divider"></div>

          <a routerLink="/dashboard/settings" routerLinkActive="active" class="nav-item" [title]="'Settings'">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="3" stroke-width="2"/>
              <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2" stroke-linecap="round"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span class="nav-label">Settings</span>
            }
          </a>
        </nav>

        <!-- User Profile at Bottom -->
        <div class="sidebar-footer">
          <div class="user-profile" (click)="toggleUserMenu()">
            <div class="user-avatar">
              @if (currentUser()?.profilePictureUrl) {
                <img [src]="currentUser()?.profilePictureUrl" [alt]="currentUser()?.firstName" />
              } @else {
                <div class="avatar-initials">{{ getUserInitials() }}</div>
              }
            </div>
            @if (!sidebarCollapsed()) {
              <div class="user-details">
                <div class="user-name">{{ currentUser()?.firstName }} {{ currentUser()?.lastName }}</div>
                <div class="user-email">{{ currentUser()?.email }}</div>
              </div>
              <svg class="user-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 9l6 6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            }
          </div>

          @if (showUserMenu()) {
            <div class="user-dropdown" (click)="$event.stopPropagation()">
              <a routerLink="/dashboard/settings" class="dropdown-item" (click)="closeUserMenu()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="3" stroke-width="2"/>
                  <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span>Settings</span>
              </a>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" (click)="logout()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Logout</span>
              </button>
            </div>
          }
        </div>
      </aside>

      <!-- Main Content Area -->
      <main class="main-content">
        <!-- Modern Topbar -->
        <header class="topbar">
          <div class="topbar-left">
            <h1 class="page-title">{{ pageTitle() }}</h1>
          </div>

          <div class="topbar-center">
            <div class="search-bar">
              <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8" stroke-width="2"/>
                <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <input type="text" placeholder="Search emails..." class="search-input" />
              <kbd class="search-kbd">⌘K</kbd>
            </div>
          </div>

          <div class="topbar-right">
            <button class="icon-btn" title="AI Assistant">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="icon-btn" title="Notifications">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="notification-dot"></span>
            </button>
          </div>
        </header>

        <!-- Page Content -->
        <div class="page-content">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>

    <!-- Click outside to close menu -->
    @if (showUserMenu()) {
      <div class="overlay" (click)="closeUserMenu()"></div>
    }

    <!-- Compose Email Modal -->
    @if (modalService.showComposeModal()) {
      <div class="modal-overlay" (click)="closeComposeModal()">
        <div class="modal-container" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">New Message</h3>
            <button class="modal-close" (click)="closeComposeModal()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <form class="modal-body" (submit)="$event.preventDefault(); submitCompose()">
            <div class="form-group">
              <label>To</label>
              <input type="email" [(ngModel)]="composeForm.to" name="to" placeholder="recipient@example.com" required />
            </div>
            <div class="form-group">
              <label>Subject</label>
              <input type="text" [(ngModel)]="composeForm.subject" name="subject" placeholder="Email subject" required />
            </div>
            <div class="form-group">
              <label>Message</label>
              <textarea [(ngModel)]="composeForm.body" name="body" rows="10" placeholder="Type your message here..." required></textarea>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-secondary" (click)="closeComposeModal()">Cancel</button>
              <button type="submit" class="btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Send Email
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- Add Task Modal -->
    @if (modalService.showTaskModal()) {
      <div class="modal-overlay" (click)="closeTaskModal()">
        <div class="modal-container" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">New Task</h3>
            <button class="modal-close" (click)="closeTaskModal()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <form class="modal-body" (submit)="$event.preventDefault(); submitTask()">
            <div class="form-group">
              <label>Task Title</label>
              <input type="text" [(ngModel)]="taskForm.title" name="title" placeholder="What needs to be done?" required />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea [(ngModel)]="taskForm.description" name="description" rows="4" placeholder="Add more details..."></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Due Date</label>
                <input type="date" [(ngModel)]="taskForm.dueDate" name="dueDate" required />
              </div>
              <div class="form-group">
                <label>Priority</label>
                <select [(ngModel)]="taskForm.priority" name="priority">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-secondary" (click)="closeTaskModal()">Cancel</button>
              <button type="submit" class="btn-primary">Create Task</button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- Add Bill Modal -->
    @if (modalService.showBillModal()) {
      <div class="modal-overlay" (click)="closeBillModal()">
        <div class="modal-container" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">New Bill</h3>
            <button class="modal-close" (click)="closeBillModal()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <form class="modal-body" (submit)="$event.preventDefault(); submitBill()">
            <div class="form-group">
              <label>Bill Name</label>
              <input type="text" [(ngModel)]="billForm.name" name="name" placeholder="e.g., Electricity Bill" required />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Amount</label>
                <input type="number" [(ngModel)]="billForm.amount" name="amount" placeholder="0.00" step="0.01" required />
              </div>
              <div class="form-group">
                <label>Category</label>
                <select [(ngModel)]="billForm.category" name="category">
                  <option value="utilities">Utilities</option>
                  <option value="subscription">Subscription</option>
                  <option value="insurance">Insurance</option>
                  <option value="rent">Rent</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Due Date</label>
              <input type="date" [(ngModel)]="billForm.dueDate" name="dueDate" required />
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-secondary" (click)="closeBillModal()">Cancel</button>
              <button type="submit" class="btn-primary">Add Bill</button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- Add Event Modal -->
    @if (modalService.showEventModal()) {
      <div class="modal-overlay" (click)="closeEventModal()">
        <div class="modal-container" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">New Event</h3>
            <button class="modal-close" (click)="closeEventModal()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <form class="modal-body" (submit)="$event.preventDefault(); submitEvent()">
            <div class="form-group">
              <label>Event Title</label>
              <input type="text" [(ngModel)]="eventForm.title" name="title" placeholder="Meeting, Call, etc." required />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea [(ngModel)]="eventForm.description" name="description" rows="3" placeholder="Add event details..."></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Start Date & Time</label>
                <input type="datetime-local" [(ngModel)]="eventForm.startDate" name="startDate" required />
              </div>
              <div class="form-group">
                <label>End Date & Time</label>
                <input type="datetime-local" [(ngModel)]="eventForm.endDate" name="endDate" required />
              </div>
            </div>
            <div class="form-group">
              <label>Location</label>
              <input type="text" [(ngModel)]="eventForm.location" name="location" placeholder="Office, Zoom, etc." />
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-secondary" (click)="closeEventModal()">Cancel</button>
              <button type="submit" class="btn-primary">Create Event</button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    /* Dashboard Layout */
    .dashboard-container {
      display: flex;
      height: 100vh;
      background: var(--color-bg-secondary);
      overflow: hidden;
    }

    /* Overlay */
    .overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.5);
      z-index: 999;
      animation: fadeIn 0.2s ease;
    }

    /* ===== SIDEBAR ===== */
    .sidebar {
      width: 280px;
      background: white;
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
      transition: width var(--transition-base);
      position: relative;
      z-index: 100;
    }

    .sidebar.collapsed {
      width: 80px;
    }

    /* Sidebar Header */
    .sidebar-header {
      padding: var(--spacing-lg);
      border-bottom: 1px solid var(--color-border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--spacing-md);
      min-height: 72px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      overflow: hidden;
    }

    .brand-icon {
      width: 40px;
      height: 40px;
      background: var(--gradient-primary);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
      box-shadow: var(--shadow-sm);
    }

    .brand-name {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      white-space: nowrap;
    }

    .collapse-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-md);
      background: transparent;
      border: none;
      color: var(--color-text-tertiary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-all);
      flex-shrink: 0;
    }

    .collapse-btn:hover {
      background: var(--color-bg-hover);
      color: var(--color-primary);
    }

    /* Sidebar Sections */
    .sidebar-section {
      padding: var(--spacing-md) var(--spacing-lg);
    }

    .compose-btn {
      width: 100%;
      padding: var(--spacing-md);
      background: var(--gradient-primary);
      color: white;
      border: none;
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-semibold);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-sm);
      cursor: pointer;
      transition: var(--transition-all);
      box-shadow: var(--shadow-sm);
    }

    .compose-btn:hover {
      box-shadow: var(--shadow-md), var(--shadow-glow);
      transform: translateY(-1px);
    }

    .compose-icon {
      flex-shrink: 0;
    }

    .sidebar.collapsed .compose-btn {
      padding: var(--spacing-md) var(--spacing-sm);
    }

    .sidebar.collapsed .compose-btn span {
      display: none;
    }

    /* Navigation */
    .sidebar-nav {
      padding: var(--spacing-sm) var(--spacing-lg);
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-md);
      border-radius: var(--radius-lg);
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-medium);
      transition: var(--transition-all);
      cursor: pointer;
      position: relative;
      margin-bottom: var(--spacing-xs);
    }

    .nav-item:hover {
      background: var(--color-bg-hover);
      color: var(--color-text-primary);
    }

    .nav-item.active {
      background: var(--gradient-card);
      color: var(--color-primary);
      font-weight: var(--font-weight-semibold);
    }

    .nav-item.active::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 60%;
      background: var(--color-primary);
      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    }

    .nav-icon {
      flex-shrink: 0;
      stroke-width: 2;
    }

    .nav-label {
      flex: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sidebar.collapsed .nav-label {
      display: none;
    }

    .badge {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      padding: 2px var(--spacing-sm);
      border-radius: var(--radius-full);
      min-width: 20px;
      text-align: center;
      flex-shrink: 0;
    }

    .badge-primary {
      background: var(--color-danger);
      color: white;
    }

    .badge-info {
      background: var(--color-info);
      color: white;
    }

    .badge-warning {
      background: var(--color-warning);
      color: white;
    }

    .sidebar.collapsed .badge {
      position: absolute;
      top: 6px;
      right: 6px;
    }

    .nav-divider {
      height: 1px;
      background: var(--color-border-light);
      margin: var(--spacing-md) 0;
    }

    /* Sidebar Footer */
    .sidebar-footer {
      padding: var(--spacing-md) var(--spacing-lg);
      border-top: 1px solid var(--color-border-light);
      position: relative;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-sm);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: var(--transition-all);
    }

    .user-profile:hover {
      background: var(--color-bg-hover);
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-full);
      overflow: hidden;
      background: var(--gradient-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: var(--shadow-sm);
    }

    .user-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar-initials {
      color: white;
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
    }

    .user-details {
      flex: 1;
      min-width: 0;
    }

    .user-name {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-email {
      font-size: var(--font-size-xs);
      color: var(--color-text-tertiary);
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-chevron {
      flex-shrink: 0;
      color: var(--color-text-tertiary);
    }

    .sidebar.collapsed .user-details,
    .sidebar.collapsed .user-chevron {
      display: none;
    }

    .user-dropdown {
      position: absolute;
      bottom: calc(100% + var(--spacing-sm));
      left: var(--spacing-lg);
      right: var(--spacing-lg);
      background: white;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      padding: var(--spacing-sm) 0;
      z-index: 1000;
      animation: slideUp 0.2s ease;
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-sm) var(--spacing-md);
      font-size: var(--font-size-sm);
      color: var(--color-text-primary);
      text-decoration: none;
      cursor: pointer;
      background: none;
      border: none;
      width: 100%;
      text-align: left;
      transition: var(--transition-fast);
      font-weight: var(--font-weight-medium);
    }

    .dropdown-item:hover {
      background: var(--color-bg-hover);
    }

    .dropdown-item svg {
      flex-shrink: 0;
      stroke-width: 2;
    }

    .dropdown-divider {
      height: 1px;
      background: var(--color-border-light);
      margin: var(--spacing-xs) 0;
    }

    /* ===== MAIN CONTENT ===== */
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
    }

    /* Topbar */
    .topbar {
      height: 72px;
      background: white;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 var(--spacing-xl);
      gap: var(--spacing-xl);
      flex-shrink: 0;
    }

    .topbar-left {
      flex: 0 0 auto;
    }

    .page-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .topbar-center {
      flex: 1;
      max-width: 600px;
    }

    .search-bar {
      position: relative;
      width: 100%;
    }

    .search-icon {
      position: absolute;
      left: var(--spacing-md);
      top: 50%;
      transform: translateY(-50%);
      color: var(--color-text-tertiary);
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: var(--spacing-sm) var(--spacing-3xl) var(--spacing-sm) var(--spacing-3xl);
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-full);
      font-size: var(--font-size-sm);
      background: var(--color-bg-secondary);
      color: var(--color-text-primary);
      transition: var(--transition-fast);
    }

    .search-input::placeholder {
      color: var(--color-text-tertiary);
    }

    .search-input:focus {
      outline: none;
      border-color: var(--color-primary);
      background: white;
      box-shadow: 0 0 0 3px rgba(74, 95, 232, 0.1);
    }

    .search-kbd {
      position: absolute;
      right: var(--spacing-md);
      top: 50%;
      transform: translateY(-50%);
      padding: 2px var(--spacing-sm);
      background: white;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: var(--font-size-xs);
      color: var(--color-text-tertiary);
      font-family: inherit;
      line-height: 1;
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
    }

    .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-full);
      background: transparent;
      border: none;
      color: var(--color-text-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-all);
      position: relative;
    }

    .icon-btn:hover {
      background: var(--color-bg-hover);
      color: var(--color-primary);
    }

    .notification-dot {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 8px;
      height: 8px;
      background: var(--color-danger);
      border: 2px solid white;
      border-radius: 50%;
    }

    /* Page Content */
    .page-content {
      flex: 1;
      overflow-y: auto;
      padding: var(--spacing-xl);
      background: var(--color-bg-secondary);
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .topbar-center {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .sidebar {
        position: fixed;
        left: -280px;
        top: 0;
        bottom: 0;
        z-index: 1000;
        transition: left var(--transition-base);
      }

      .sidebar.mobile-open {
        left: 0;
      }

      .sidebar.collapsed {
        width: 280px;
      }

      .page-title {
        font-size: var(--font-size-xl);
      }

      .topbar {
        padding: 0 var(--spacing-lg);
      }

      .page-content {
        padding: var(--spacing-lg);
      }
    }

    /* ===== MODAL STYLES ===== */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      padding: var(--spacing-xl);
      animation: fadeIn 0.2s ease;
    }

    .modal-container {
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-2xl);
      width: 100%;
      max-width: 600px;
      max-height: 90vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      animation: slideUp 0.3s ease;
    }

    .modal-header {
      padding: var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .modal-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .modal-close {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-full);
      background: transparent;
      border: none;
      color: var(--color-text-tertiary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-all);
    }

    .modal-close:hover {
      background: var(--color-bg-hover);
      color: var(--color-text-primary);
    }

    .modal-body {
      flex: 1;
      overflow-y: auto;
      padding: var(--spacing-xl);
    }

    .form-group {
      margin-bottom: var(--spacing-lg);
    }

    .form-group label {
      display: block;
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-xs);
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: var(--spacing-md);
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      color: var(--color-text-primary);
      transition: var(--transition-all);
      font-family: inherit;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgba(74, 95, 232, 0.1);
    }

    .form-group textarea {
      resize: vertical;
      min-height: 100px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--spacing-lg);
    }

    .modal-footer {
      padding: var(--spacing-xl);
      border-top: 1px solid var(--color-border-light);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--spacing-md);
    }

    .btn-primary,
    .btn-secondary {
      padding: var(--spacing-md) var(--spacing-xl);
      border-radius: var(--radius-lg);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
      border: none;
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
    }

    .btn-primary {
      background: var(--gradient-primary);
      color: white;
      box-shadow: var(--shadow-md);
    }

    .btn-primary:hover {
      box-shadow: var(--shadow-lg), var(--shadow-glow);
      transform: translateY(-1px);
    }

    .btn-secondary {
      background: var(--color-bg-secondary);
      color: var(--color-text-secondary);
    }

    .btn-secondary:hover {
      background: var(--color-bg-hover);
      color: var(--color-text-primary);
    }

    @media (max-width: 768px) {
      .modal-container {
        max-width: 100%;
        max-height: 100vh;
        border-radius: 0;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly modalService = inject(ModalService);

  readonly currentUser = this.authService.currentUser;
  readonly showUserMenu = signal(false);
  readonly sidebarCollapsed = signal(false);
  readonly unreadCount = signal(0);
  readonly tasksCount = signal(0);
  readonly billsCount = signal(0);

  // Form models
  composeForm = {
    to: '',
    subject: '',
    body: ''
  };

  taskForm = {
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  };

  billForm = {
    name: '',
    amount: '',
    dueDate: '',
    category: 'utilities'
  };

  eventForm = {
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    location: ''
  };

  pageTitle = computed(() => {
    const url = this.router.url;
    if (url.includes('/dashboard/inbox')) return 'Inbox';
    if (url.includes('/dashboard/tasks')) return 'Tasks';
    if (url.includes('/dashboard/bills')) return 'Bills';
    if (url.includes('/dashboard/calendar')) return 'Calendar';
    if (url.includes('/dashboard/settings')) return 'Settings';
    return 'Dashboard';
  });

  getUserInitials(): string {
    const user = this.currentUser();
    if (!user) return '?';
    const first = user.firstName?.charAt(0) || '';
    const last = user.lastName?.charAt(0) || '';
    return (first + last).toUpperCase();
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update(collapsed => !collapsed);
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

  // Modal methods
  openComposeModal() {
    this.modalService.openComposeModal();
  }

  closeComposeModal() {
    this.modalService.closeComposeModal();
    this.resetComposeForm();
  }

  openTaskModal() {
    this.modalService.openTaskModal();
  }

  closeTaskModal() {
    this.modalService.closeTaskModal();
    this.resetTaskForm();
  }

  openBillModal() {
    this.modalService.openBillModal();
  }

  closeBillModal() {
    this.modalService.closeBillModal();
    this.resetBillForm();
  }

  openEventModal() {
    this.modalService.openEventModal();
  }

  closeEventModal() {
    this.modalService.closeEventModal();
    this.resetEventForm();
  }

  // Form submissions
  submitCompose() {
    console.log('Sending email:', this.composeForm);
    // TODO: Integrate with email service
    this.closeComposeModal();
  }

  submitTask() {
    console.log('Creating task:', this.taskForm);
    // TODO: Integrate with task service
    this.closeTaskModal();
  }

  submitBill() {
    console.log('Adding bill:', this.billForm);
    // TODO: Integrate with bill service
    this.closeBillModal();
  }

  submitEvent() {
    console.log('Creating event:', this.eventForm);
    // TODO: Integrate with calendar service
    this.closeEventModal();
  }

  // Form resets
  private resetComposeForm() {
    this.composeForm = { to: '', subject: '', body: '' };
  }

  private resetTaskForm() {
    this.taskForm = { title: '', description: '', dueDate: '', priority: 'medium' };
  }

  private resetBillForm() {
    this.billForm = { name: '', amount: '', dueDate: '', category: 'utilities' };
  }

  private resetEventForm() {
    this.eventForm = { title: '', description: '', startDate: '', endDate: '', location: '' };
  }
}
