export interface Bill {
  id: string;
  vendor: string;
  amount: number;
  currency: string;
  dueDate: string;
  status: string;
  category?: string;
  description?: string;
  emailId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BillRequest {
  vendor: string;
  amount: number;
  currency: string;
  dueDate: string;
  status: string;
  category?: string;
  description?: string;
  emailId?: string;
}
