/**
 * General formatting utilities.
 */

/** Format number as Pakistani Rupee: 1500000 → "15 Lac" */
export const formatPKR = (amount: number): string => {
  if (amount >= 10_000_000) return `${(amount / 10_000_000).toFixed(1)} Crore`;
  if (amount >= 100_000) return `${(amount / 100_000).toFixed(1)} Lac`;
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)}K`;
  return amount.toString();
};

/** Truncate text with ellipsis */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
};

/** Capitalize first letter of each word */
export const toTitleCase = (str: string): string =>
  str.replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());

/** Format phone number: 03001234567 → "+92 300 1234567" */
export const formatPhonePK = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    return `+92 ${cleaned.slice(1, 4)} ${cleaned.slice(4)}`;
  }
  return phone;
};
