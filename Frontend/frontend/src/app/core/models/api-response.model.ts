export interface ApiError {
  message: string;
  status: number;
  timestamp: string;
  path?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}
