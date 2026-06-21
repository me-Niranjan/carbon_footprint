/**
 * Sanitizes numeric input to ensure no malicious injection and valid numbers.
 * @param {string|number} value - The input value.
 * @returns {number} A safe parsed number.
 */
export const sanitizeNumericInput = (value) => {
  if (value === undefined || value === null || value === '') return 0;
  const parsed = Number(value);
  if (isNaN(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
};

/**
 * Escapes HTML strings to prevent XSS.
 * @param {string} str - The string to escape.
 * @returns {string} Escaped string.
 */
export const escapeHtml = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};
