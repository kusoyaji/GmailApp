import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Calendar</h1>
        <button class="btn-primary">+ New Event</button>
      </div>

      <div class="empty-state">
        <div class="empty-icon">📅</div>
        <h3>No events yet</h3>
        <p>Events and appointments from your emails will appear here.</p>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .page-header h1 {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0;
    }

    .btn-primary {
      padding: 10px 20px;
      background: var(--color-primary);
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
    }

    .btn-primary:hover {
      background: #0052cc;
    }

    .empty-state {
      background: white;
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 80px 20px;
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
      margin: 0;
    }
  `]
})
export class CalendarComponent {}
