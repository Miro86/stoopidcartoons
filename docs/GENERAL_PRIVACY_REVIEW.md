# Shared app and game privacy policy — REVIEW

Updated locally on 2026-12-29. Nothing published or deployed. This review supersedes the Orbit Grill-only scope in `PRIVACY_POLICY_REVIEW.md`; that earlier report remains the historical record of the original implementation review.

## Scope and content

The owner explicitly confirmed that **all StoopidCartoons apps and games** use the exact same AdMob, Firebase Analytics, Crashlytics, other services, approach and privacy settings. The policy now states this universally, rather than limiting the detailed disclosures to Orbit Grill or a subset of products. This extension relies on that owner confirmation; no other game repositories or service consoles were inspected or changed.

The English policy was generalized first, then the changes were translated into all ten other existing locales: German, French, Italian, Spanish, Portuguese, Serbian Cyrillic, Croatian, Dutch, Polish and Romanian. No locales were added.

Shared disclosures retain the age classifications and under-18/unknown-age restrictions; adult-only advertising and UMP choices; separate, default-off Firebase settings and first-start questions; local data and first-start answer state; reminder opt-in, Android permission and cancellation; provider data categories; retention, deletion, parental contact and rights. Game features such as levels, lives and rewards are examples where those features exist. That wording does not create exceptions to the shared services or privacy settings. Android-specific permissions and controls are identified as applying to Android devices.

The detailed section is now titled “Privacy information for all our apps and games.” Orbit Grill is mentioned only as an included example in the shared introduction, with no exclusive product notice or package ID. The website's general privacy coverage remains in place. Existing terms, branding, website analytics, provider URLs and app settings are unchanged.

## URLs and compatibility

- Existing policy: `https://www.stoopidcartoons.com/en/privacy/`
- Shared disclosure: `https://www.stoopidcartoons.com/en/privacy/#apps-and-games`
- Shared subsections: `#apps-and-games-age`, `#apps-and-games-analytics`, `#apps-and-games-reminders`, and the other existing subsection suffixes.
- Old `#orbit-grill` and all twelve `#orbit-grill-{subsection}` fragments remain valid compatibility anchors on every language route.
- The existing site canonical host configuration without `www` is preserved.

## Changed files

- `src/data/privacy/{en,de,fr,it,es,pt,sr,hr,nl,pl,ro}.json`: shared scope, general app/game wording and translations; rename the old `orbitTitle`, `orbitIntro` and `orbitSections` content fields to `appsTitle`, `appsIntro` and `appSections`.
- `src/components/PrivacyPolicy.astro`: shared navigation and section IDs, with old fragment aliases retained.
- `scripts/check-privacy.mjs`: validate shared content and both shared and legacy anchors.
- `docs/GENERAL_PRIVACY_REVIEW.md` and the pointer in `docs/PRIVACY_POLICY_REVIEW.md`: record current scope and owner confirmation.

## Validation and publication

- Production build: 354 static pages, including all 11 privacy routes.
- TypeScript: `./node_modules/.bin/tsc --noEmit`.
- Generated pages: `node scripts/check-privacy.mjs`; checks all locale content keys, 8 general sections, 12 shared subsections, headings, dates, resource and internal links, translated text, and both new and legacy anchors. Checks also reject an Orbit Grill-exclusive content schema or package ID.
- Browser checks: all 11 locales at desktop and mobile widths; shared navigation and old fragment targets, no horizontal overflow, and readable content with JavaScript disabled. Evidence is saved under `/private/tmp/stoopidcartoons-general-privacy-review/` for this session.
- Whitespace: `git diff --check`.
- No lint or test commands are configured in the website package; the existing build, type checking and generated-page checker are used.

The existing published revision date is retained in `src/data/privacy.ts`; set it to the actual publication day when publication is authorized, as requested previously. This remains a local REVIEW. Earlier provider-retention/configuration and publication review points in the original report still apply; the scope extension itself is now owner-confirmed for all apps and games.

## Local preview

```sh
cd /Users/miro/Desktop/SC/stoopidcartoons
npm run build
./node_modules/.bin/tsc --noEmit
node scripts/check-privacy.mjs
npm run preview -- --host 127.0.0.1 --port 4321
```

Open `http://127.0.0.1:4321/en/privacy/#apps-and-games`. Replace `en` with any other supported locale to review its translation. Existing Orbit Grill fragment links reach the same shared policy. Preview serves the last build; rebuild after editing. Stop it with Ctrl+C.
