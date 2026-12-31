import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getApiErrorMessage(err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string; errors?: Array<{ message: string }> } | undefined;
    if (data?.errors?.length) {
      return data.errors.map((e) => e.message).join(' • ');
    }
    if (data?.message) return data.message;
    if (err.code === 'ERR_NETWORK') {
      return 'Unable to connect to the backend API server. Verify the server and MongoDB connection are running.';
    }
  }
  return fallback;
}
