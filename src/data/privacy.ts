import en from './privacy/en.json';
import de from './privacy/de.json';
import fr from './privacy/fr.json';
import it from './privacy/it.json';
import es from './privacy/es.json';
import pt from './privacy/pt.json';
import sr from './privacy/sr.json';
import hr from './privacy/hr.json';
import nl from './privacy/nl.json';
import pl from './privacy/pl.json';
import ro from './privacy/ro.json';
import type { Locale } from '../utils/translations';

export type PrivacyPolicy = typeof en;
export const privacyPolicies = { en, de, fr, it, es, pt, sr, hr, nl, pl, ro } satisfies Record<Locale, PrivacyPolicy>;

// Review date for the local draft; confirm/update before publication.
export const privacyUpdated = '2026-12-23';
export const privacyResources = [
  'https://policies.google.com/privacy',
  'https://policies.google.com/technologies/partner-sites',
  'https://firebase.google.com/support/privacy',
  'https://myadcenter.google.com/',
] as const;
