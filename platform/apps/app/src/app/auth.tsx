import { Redirect } from 'expo-router';

/** sokrat://auth is the OAuth return address. The sign-in session reads the URL itself; if the system also routes it here, go back to the account screen. */
export default function AuthReturn() {
  return <Redirect href="/vise/racun" />;
}
