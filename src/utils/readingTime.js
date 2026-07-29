const WORDS_PER_MINUTE = 200;

/** Estimates reading time from raw post content (HTML/markdown/plain text). */
export function estimateReadingTime(content = '') {
  const plainText = content.replace(/<[^>]*>/g, ' ');
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
