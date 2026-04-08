/**
 * App-wide regular expressions.
 * Single source of truth — import from '@/constants' everywhere.
 */
export const REGEX = {
  /** Strong password: 8+ chars, upper, lower, number & special char.
   *  Allows middle spaces but no leading/trailing spaces. */
  PASSWORD:
    /^(?! )(?!.* $)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()[\]{}])[A-Za-z\d@$!%*?&#^()[\]{} ]{8,}$/,

  /** Standard email format */
  EMAIL: /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

  /** Pakistani mobile number — 03xxxxxxxxx (11 digits) */
  PHONE_PK: /^03[0-9]{9}$/,

  /** International phone — digits only, 10–15 digits */
  PHONE: /^[0-9]{10,15}$/,

  /** International phone with optional + and spaces/dashes */
  CONTACT_PHONE: /^\+?\d[\d\s-]{7,}$/,

  /** Phone format — 10 to 12 digits only */
  PHONE_FORMAT: /^[0-9]{10,12}$/,

  /** Name — letters and spaces only */
  NAME: /^[A-Za-z\s]+$/,

  /** Alphanumeric username with underscores, lowercase only */
  USERNAME: /^[a-z0-9_]+$/,

  /** Allows numbers with optional decimal point */
  ACCEPT_NUMBER_ONLY: /^[0-9]*\.?[0-9]*$/,

  /** Digits only — no spaces or symbols */
  NUMERIC: /^[0-9]+$/,

  /** Single digit only (0–9) */
  DIGIT_ONLY: /^\d?$/,

  /** Letters only — extracts/matches letters globally */
  LETTERS_ONLY: /[A-Za-z]/g,

  /** Letters and spaces — validation */
  LETTERS_WITH_SPACES: /^[A-Za-z\s]*$/,

  /** Letters only — strict, no spaces */
  LETTERS_ONLY_STRICT: /^[A-Za-z]*$/,

  /** Checks string is not only whitespace */
  BLANK_SPACES: /[^\s*].*[^\s*]/g,

  /** Matches any whitespace occurrence */
  HAS_WHITESPACE: /\s/,

  /** Matches multiple consecutive spaces (for normalization) */
  NORMALIZE_WHITESPACE: /\s+/g,

  /** Removes all non-numeric characters */
  REMOVE_NON_DIGITS: /\D/g,

  /** Removes leading zeros */
  REMOVE_LEADING_ZERO: /^0+/,

  /** Matches comma followed by a space — globally */
  COMMA_WITH_SPACE: /, /g,

  /** Strips parenthetical content e.g. " (Azad Kashmir)" from location strings */
  LOCATION_PARENTHETICAL: /\s*\([^)]*\)/g,
};
