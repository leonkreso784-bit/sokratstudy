import { syncAvailable } from '@/lib/account';
import { apiUrl } from '@/lib/api';

const ALL_ROWS = [
  { label: 'Menze', href: '/vise/menze', sf: 'fork.knife', md: 'restaurant', testID: 'vise-menze' },
  { label: 'X-ica', href: '/vise/xica', sf: 'creditcard', md: 'credit_card', testID: 'vise-xica' },
  { label: 'Obavijesti', href: '/vise/obavijesti', sf: 'bell', md: 'notifications', testID: 'vise-obavijesti' },
  { label: 'Izgled', href: '/vise/izgled', sf: 'paintpalette', md: 'palette', testID: 'vise-izgled' },
  { label: 'Podsjetnici', href: '/vise/podsjetnici', sf: 'bell.badge', md: 'alarm', testID: 'vise-podsjetnici' },
  { label: 'Merlin', href: '/vise/merlin', sf: 'calendar.badge.clock', md: 'event', testID: 'vise-merlin' },
  { label: 'Moj studij', href: '/vise/moj-studij', sf: 'graduationcap', md: 'school', testID: 'vise-moj-studij' },
  { label: 'Sokrat Study račun', href: '/vise/racun', sf: 'person.crop.circle', md: 'account_circle', testID: 'vise-racun' },
  { label: 'Sokrat Study Pro', href: '/vise/pro', sf: 'sparkles', md: 'auto_awesome', testID: 'vise-pro' },
  { label: 'Privatnost', href: '/vise/privatnost', sf: 'hand.raised', md: 'privacy_tip', testID: 'vise-privatnost' },
  { label: 'Pozivnica', href: '/vise/pozivnica', sf: 'ticket', md: 'confirmation_number', testID: 'vise-pozivnica' },
  { label: 'O aplikaciji', href: '/vise/o-aplikaciji', sf: 'info.circle', md: 'info', testID: 'vise-o-aplikaciji' },
  ...(__DEV__ ? [({ label: 'Mjerenje (razvoj)', href: '/vise/mjerenje', sf: 'speedometer', md: 'speed', testID: 'vise-mjerenje' } as const)] : []),
] as const;

/**
 * Merlin is for beta testers (and dev builds); the Sokrat account is for everyone, through Sokrat Study. The invite row shows while no code is accepted on
 * this phone (also in dev builds, so the screen can be tried). Rows that need the server hide in a build without one.
 */
const ONLINE: string[] = ['/vise/racun', '/vise/pro'];
const BETA: string[] = ['/vise/merlin', '/vise/moj-studij'];
/** `invited` comes from usePref('beta.ok') in the list, so the React Compiler re-renders the rows when it changes. */
export const viseRows = (invited: boolean, _demo: boolean) =>
  ALL_ROWS.filter((r) => !BETA.includes(r.href) || __DEV__ || invited)
    .filter((r) => r.href !== '/vise/pozivnica' || (apiUrl() !== '' && !invited))
    .filter((r) => syncAvailable() || !ONLINE.includes(r.href));
