export interface Email {
  id: string;
  gmailMessageId: string;
  threadId: string;
  subject: string;
  body: string;
  sender: string;
  senderName?: string;
  receivedAt: string;
  hasAttachments: boolean;
  attachmentCount: number;
  importance?: number;
  urgency?: number;
  sentiment?: string;
  topic?: string;
  aiSummary?: string;
  suggestedReply?: string;
  priority: string;
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
  labels?: string[];
}

export interface EmailResponse {
  id: string;
  subject: string;
  body: string;
  sender: string;
  senderName?: string;
  receivedAt: string;
  hasAttachments: boolean;
  attachmentCount: number;
  importance?: number;
  urgency?: number;
  sentiment?: string;
  topic?: string;
  aiSummary?: string;
  suggestedReply?: string;
  priority: string;
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
}

export interface DashboardSummary {
  totalEmails: number;
  unreadCount: number;
  starredCount: number;
  highPriorityCount: number;
  mediumPriorityCount: number;
  lowPriorityCount: number;
  todayCount: number;
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
