/** Normalizes Axios/API error shapes (see backend's global exception handler) into a display string. */
export function getErrorMessage(error) {
  if (!error) return 'Something went wrong. Please try again.';

  const data = error?.response?.data;
  if (data?.validationErrors && typeof data.validationErrors === 'object') {
    const firstError = Object.values(data.validationErrors)[0];
    if (firstError) return firstError;
  }
  if (data?.message) return data.message;
  if (error.message === 'Network Error') return 'Cannot reach the server. Please check your connection.';
  return error.message || 'Something went wrong. Please try again.';
}
