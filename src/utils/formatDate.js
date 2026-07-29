import { format, formatDistanceToNow, parseISO } from 'date-fns';

export function formatDate(dateString, pattern = 'MMM d, yyyy') {
  if (!dateString) return '';
  try {
    return format(parseISO(dateString), pattern);
  } catch {
    return dateString;
  }
}

export function formatRelativeDate(dateString) {
  if (!dateString) return '';
  try {
    return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
}
