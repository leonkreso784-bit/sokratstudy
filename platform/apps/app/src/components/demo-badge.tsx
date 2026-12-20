import { Badge } from '@/components/ui';
import { usePref } from '@/lib/prefs';

/** The PRIMJER capsule, once at the top of a screen that shows demo data (DESIGN.md Do 14). Nothing when demo mode is off. */
export function DemoBadge() {
  const demo = usePref('demo') === '1';
  return demo ? <Badge kind="sample" label="PRIMJER" /> : null;
}
