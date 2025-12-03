import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../core/services/modal.service';

@Component({
  selector: 'app-bills',
  imports: [CommonModule],
  template: `
    <div class="bills-container">
      <div class="bills-header">
        <div class="header-left">
          <h2 class="bills-title">Bills & Payments</h2>
          <span class="bills-count">0 pending</span>
        </div>
        <button class="add-bill-btn" (click)="modalService.openBillModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>Add Bill</span>
        </button>
      </div>

      <div class="empty-state">
        <div class="empty-illustration">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="50" fill="#F8FAFC"/>
            <rect x="35" y="35" width="50" height="40" rx="3" stroke="#CBD5E1" stroke-width="2" fill="none"/>
            <path d="M60 50v10M55 55h10" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3 class="empty-title">No bills to track</h3>
        <p class="empty-description">Add bills manually or let AI extract them from your emails</p>
      </div>
    </div>
  `,
  styles: [`
    .bills-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
    }

    .bills-header {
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

    .bills-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      margin: 0;
    }

    .bills-count {
      font-size: var(--font-size-sm);
      color: var(--color-text-tertiary);
    }

    .add-bill-btn {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      padding: var(--spacing-sm) var(--spacing-lg);
      background: var(--gradient-primary);
      color: white;
      border: none;
      border-radius: var(--radius-lg);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;
      transition: var(--transition-all);
    }

    .add-bill-btn:hover {
      box-shadow: var(--shadow-md), var(--shadow-glow);
      transform: translateY(-1px);
    }

    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: var(--spacing-4xl);
    }

    .empty-illustration {
      margin-bottom: var(--spacing-xl);
    }

    .empty-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      margin: 0 0 var(--spacing-sm) 0;
    }

    .empty-description {
      color: var(--color-text-secondary);
      margin: 0;
    }
  `]
})
export class BillsComponent {
  readonly modalService = inject(ModalService);
}
