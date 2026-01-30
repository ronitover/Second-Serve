/**
 * Phone number rule: only digits, exactly 10 digits (Indian mobile).
 * Use for all phone inputs (donor/ngo registration, volunteer numbers).
 */

export const PHONE_LENGTH = 10;
export const PHONE_PATTERN = /^\d{10}$/;

export function isValidPhone(value) {
  return PHONE_PATTERN.test((value || '').trim());
}

/** Strip non-digits and limit to 10 characters. Use in onChange for phone inputs. */
export function normalizePhoneInput(value) {
  return (value || '').replace(/\D/g, '').slice(0, PHONE_LENGTH);
}

export const PHONE_ERROR_MESSAGE = 'Enter a valid 10-digit mobile number';
