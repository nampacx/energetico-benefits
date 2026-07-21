/**
 * Sanitize a URL to prevent javascript: and other dangerous URI schemes
 * from being used in src/href attributes.
 *
 * Only http, https, and data URIs (for images) are permitted.
 * Any other scheme falls back to the provided fallback value.
 */
export function sanitizeUrl(url, fallback = '') {
  if (!url) return fallback;
  try {
    const parsed = new URL(url);
    if (['http:', 'https:', 'data:'].includes(parsed.protocol)) {
      return url;
    }
    return fallback;
  } catch {
    // Relative URLs (no protocol) are also safe
    if (!url.includes(':')) return url;
    return fallback;
  }
}

/**
 * Convenience wrapper specifically for image src attributes.
 * Falls back to an empty string so the browser simply shows a broken-image
 * placeholder rather than executing malicious code.
 */
export function sanitizeImgSrc(url) {
  return sanitizeUrl(url, '');
}
