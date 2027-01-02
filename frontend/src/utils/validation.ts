export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[0-9]{10}$/; // Assuming 10 digit phone numbers
  return phoneRegex.test(phone);
};

/** Allow digits and at most one decimal point for numeric amount/rate inputs. */
export const sanitizeDecimalInput = (value: string): string => {
  const cleaned = value.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join('')}`;
};

/** Allow digits only for integer inputs such as years, months, and days. */
export const sanitizeIntegerInput = (value: string): string => {
  return value.replace(/[^0-9]/g, '');
};

/**
 * Sanitize numeric input and show a validation error when alphabets or invalid characters are entered.
 */
export const handleNumericInputChange = (
  value: string,
  setter: (v: string) => void,
  setError: (msg: string) => void,
  allowDecimal = true,
): void => {
  const hasInvalid = allowDecimal ? /[^0-9.]/.test(value) : /[^0-9]/.test(value);
  setError(hasInvalid ? 'Only numbers are allowed' : '');
  setter(allowDecimal ? sanitizeDecimalInput(value) : sanitizeIntegerInput(value));
};
