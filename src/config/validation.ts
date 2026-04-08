import * as yup from 'yup';
import { REGEX } from '@/constants';

// ─── Re-export yup for convenience ───────────────────────────────────────────
export { yup };
export type { InferType } from 'yup';

// ─── Common Field Schemas ─────────────────────────────────────────────────────
// Reusable yup building blocks — compose these into your feature-specific
// form schemas (e.g. src/screens/Auth/Login/schema.ts).
//
// USAGE:
//   import { yup, yupRules, InferType } from '@/config'
//   const schema = yup.object({ email: yupRules.email(), password: yupRules.password() })
//   type LoginForm = InferType<typeof schema>

export const yupRules = {
  /** Required, trimmed, non-empty string */
  requiredString: (label = 'This field') => yup.string().trim().required(`${label} is required`),

  /** Optional string — allows empty / undefined */
  optionalString: () => yup.string().trim().optional(),

  /** Email — uses REGEX.EMAIL */
  email: () =>
    yup
      .string()
      .trim()
      .matches(REGEX.EMAIL, 'Please enter a valid email address')
      .required('Email is required'),

  /** Strong password — uses REGEX.PASSWORD */
  password: () =>
    yup
      .string()
      .matches(
        REGEX.PASSWORD,
        'Password must be 8+ characters with uppercase, lowercase, number & special character'
      )
      .required('Password is required'),

  /** Confirm-password — must match another field */
  confirmPassword: (refField = 'password') =>
    yup
      .string()
      .oneOf([yup.ref(refField)], 'Passwords do not match')
      .required('Please confirm your password'),

  /** Pakistani mobile number — 03xxxxxxxxx */
  phone: () =>
    yup
      .string()
      .matches(REGEX.PHONE_PK, 'Enter a valid Pakistani number (03xxxxxxxxx)')
      .required('Phone number is required'),

  /** Name — letters and spaces only */
  name: () =>
    yup
      .string()
      .trim()
      .matches(REGEX.NAME, 'Name can only contain letters and spaces')
      .required('Name is required'),

  /** Positive number */
  positiveNumber: (label = 'Value') =>
    yup
      .number()
      .typeError(`${label} must be a number`)
      .positive(`${label} must be greater than 0`)
      .required(`${label} is required`),

  /** Required checkbox / boolean */
  requiredBoolean: (label = 'This') =>
    yup.boolean().oneOf([true], `${label} must be accepted`).required(),
};
