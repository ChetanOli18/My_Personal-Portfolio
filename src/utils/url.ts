/**
 * Returns true when a URL string is a valid HTTP or HTTPS link.
 */
export function isValidHttpUrl(url?: string): boolean {
  return Boolean(url && /^https?:\/\//i.test(url));
}
