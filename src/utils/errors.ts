import { ApiError } from '@/types';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public errors?: any[]
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleApiError = (error: any): ApiError => {
  if (error.response) {
    return {
      success: false,
      message: error.response.data?.message || 'An error occurred',
      statusCode: error.response.status,
      errors: error.response.data?.errors,
    };
  } else if (error.request) {
    return {
      success: false,
      message: 'Network error. Please check your connection.',
      statusCode: 0,
    };
  } else {
    return {
      success: false,
      message: error.message || 'An unexpected error occurred',
      statusCode: 500,
    };
  }
};
