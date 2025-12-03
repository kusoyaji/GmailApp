import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  showComposeModal = signal(false);
  showTaskModal = signal(false);
  showBillModal = signal(false);
  showEventModal = signal(false);

  openComposeModal() {
    this.showComposeModal.set(true);
  }

  closeComposeModal() {
    this.showComposeModal.set(false);
  }

  openTaskModal() {
    this.showTaskModal.set(true);
  }

  closeTaskModal() {
    this.showTaskModal.set(false);
  }

  openBillModal() {
    this.showBillModal.set(true);
  }

  closeBillModal() {
    this.showBillModal.set(false);
  }

  openEventModal() {
    this.showEventModal.set(true);
  }

  closeEventModal() {
    this.showEventModal.set(false);
  }
}
