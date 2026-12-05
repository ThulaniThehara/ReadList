// Turns an RTK Query or unknown error into a short, user-friendly message.
export const getErrorMessage = (error: unknown, fallback = 'Something went wrong'): string => {
  if (typeof error !== 'object' || error === null) return fallback;
  const e = error as { status?: unknown; data?: unknown; message?: unknown };

  if (e.status === 'FETCH_ERROR') return 'Network error. Check your connection and try again.';
  if (typeof e.data === 'object' && e.data !== null) {
    const message = (e.data as { message?: unknown }).message;
    if (typeof message === 'string') return message;
  }
  if (typeof e.message === 'string') return e.message;
  return fallback;
};
