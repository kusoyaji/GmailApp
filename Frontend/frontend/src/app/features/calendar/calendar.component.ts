import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../core/services/modal.service';

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  template: `
    <div class="calendar-container">
      <div class="calendar-header">
        <h2 class="calendar-title">Calendar</h2>
        <button class="new-event-btn" (click)="modalService.openEventModal()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>New Event</span>
        </button>
      </div>

      <div class="empty-state">
        <div class="empty-illustration">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="50" fill="#F8FAFC"/>
            <rect x="30" y="35" width="60" height="50" rx="3" stroke="#CBD5E1" stroke-width="2" fill="none"/>
            <path d="M45 30v10M75 30v10M30 50h60" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3 class="empty-title">No events scheduled</h3>
        <p class="empty-description">Create events or sync them from your emails</p>
      </div>
    </div>
  `,
  styles: [`
    .calendar-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
    }

    .calendar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--spacing-lg) var(--spacing-xl);
      border-bottom: 1px solid var(--color-border-light);
    }

    .calendar-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      margin: 0;
    }

    .new-event-btn {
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

    .new-event-btn:hover {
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
export class CalendarComponent {
  readonly modalService = inject(ModalService);
}
