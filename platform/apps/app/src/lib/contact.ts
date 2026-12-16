import Constants from 'expo-constants';

/** The contact address from `extra.contactEmail` in app.json; null while it is empty, so screens omit the contact line. */
export function contactEmail(): string | null {
  const v = (Constants.expoConfig?.extra as { contactEmail?: unknown } | undefined)?.contactEmail;
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : null;
}
