import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../core/services/modal.service';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule],
  template: `
    <div class="tasks-container">
      <div class="tasks-header">
        <div class="header-left">
          <h2 class="tasks-title">Tasks</h2>
          <span class="tasks-count">0 active tasks</span>
        </div>
        <button class="create-task-btn" (click)="modalService.openTaskModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>New Task</span>
        </button>
      </div>

      <div class="empty-state">
        <div class="empty-illustration">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="50" fill="#F8FAFC"/>
            <path d="M45 60l10 10 20-20" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="35" y="30" width="50" height="60" rx="4" stroke="#CBD5E1" stroke-width="2" fill="none"/>
          </svg>
        </div>
        <h3 class="empty-title">No tasks yet</h3>
        <p class="empty-description">Create tasks manually or let AI extract them from your emails</p>
        <button class="empty-action-btn" (click)="modalService.openTaskModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>Create First Task</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .tasks-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: var(--radius-xl);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }

    .tasks-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--spacing-lg) var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
    }

    .header-left {
      display: flex;
      align-items: baseline;
      gap: var(--spacing-md);
    }

    .tasks-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      margin: 0;
    }

    .tasks-count {
      font-size: var(--font-size-sm);
      color: var(--color-text-tertiary);
      font-weight: var(--font-weight-medium);
    }

    .create-task-btn {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-lg);
      background: var(--gradient-primary);
      color: white;
      border: none;
      border-radius: var(--radius-lg);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
      box-shadow: var(--shadow-sm);
    }

    .create-task-btn:hover {
      box-shadow: var(--shadow-md), var(--shadow-glow);
      transform: translateY(-1px);
    }

    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-4xl) var(--spacing-xl);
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
      margin: 0 0 var(--spacing-xl) 0;
    }

    .empty-action-btn {
      display: flex;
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
  `]
})
export class TasksComponent {
  readonly modalService = inject(ModalService);
}
