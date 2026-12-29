# Shared app and game privacy policy — REVIEW

Updated locally on 2026-12-29 using the owner's latest supplied age, advertising and telemetry specification. Nothing published or deployed. This review supersedes the Orbit Grill-only scope and earlier default-off/adult-only settings in `PRIVACY_POLICY_REVIEW.md`; that earlier report remains a historical record, not evidence that the latest practices were verified in current game builds.

## Scope and content

The owner explicitly confirmed that **all StoopidCartoons apps and games** use the exact same AdMob, Firebase Analytics, Crashlytics, other services, approach and privacy settings. The policy now states this universally, rather than limiting the detailed disclosures to Orbit Grill or a subset of products. This extension relies on that owner confirmation; no other game repositories or service consoles were inspected or changed.

The English policy was generalized first, then the changes were translated into all ten other existing locales: German, French, Italian, Spanish, Portuguese, Serbian Cyrillic, Croatian, Dutch, Polish and Romanian. No locales were added.

The latest supplied text was generalized for all apps and games, with no individual product section. It replaces the earlier behavior as follows:

- The first launch asks once for a birth year; only an age group is retained locally.
- Under 13: no ads, statistics or crash reports.
- Ages 13–17: no statistics or crash reports. Ads are never personalized, are rated for general audiences, and are available only in checked countries. The stated European app eligibility rule starts at 16, or 13 in the UK, and requires Google's form to permit ads. Countries requiring parental permission or not checked receive no teen ads.
- The network/SIM country eligibility check takes place locally and is not sent to StoopidCartoons. Separately, enabled adult Firebase processing includes country, as the source text states.
- Adults: AdMob advertising with required consent messages; personalization only after permission in the form and never after refusal or sale/sharing opt-out.
- Adult Firebase statistics and crash reports: off until consent where prior consent is required; otherwise on until disabled. Both have controls in **Settings → Privacy**. Events include levels started/won/lost, boosters used, ads watched and screens opened, with a random app ID, device model, Android version and country. These Firebase data are not used for advertising.
- Local progress, no accounts and no publisher-operated app/game server are distinguished from information sent to Google services.
- Reminders are optional and requested at first launch, without retaining the earlier unsupported blanket claim that they are off by default. They remain local and can be switched off.
- Privacy controls allow disabling statistics and crashes, managing applicable ad choices and deleting data collected on the phone. Local deletion or uninstalling is not described as deletion of Google's transmitted records.

The earlier all-under-18 ad ban, default-off-only Firebase opt-in wording, exact-age keypad/correction flow, local SDK purge guarantees, and blanket Android-backup-disabled claim were removed from the current disclosure where the latest specification does not support them. General information was also adjusted to avoid suggesting current app accounts. Game features such as levels, lives and rewards remain examples where those features exist; this does not create service-setting exceptions. Android-specific controls concern Android devices.

The detailed section remains titled “Privacy information for all our apps and games.” No game is named in the public disclosure; old Orbit Grill fragment IDs remain solely for compatibility. The website's general privacy coverage remains in place. Existing terms, branding, website analytics, provider URLs and app settings are unchanged. No in-game `PRIVACY_POLICY_TEXT`, game project, or Google console was edited.

## Evidence and publication review

The source for the latest behavior is the owner's pasted specification and explicit instruction that all apps use the same settings. The code/build observations in the original report describe an earlier implementation and must not be treated as verification of this replacement behavior. No current Cowboy Duel or other game build was inspected in this update.

Official resources reviewed again for this revision:

- [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335): age/country-dependent child protection and SDK/identifier restrictions. The stated 16/13 thresholds are described as the publisher's eligibility rule, not as a universal legal consent-age determination.
- [Google UMP integration](https://developers.google.com/admob/android/privacy): applicable consent messages and privacy choices.
- [Firebase Android data disclosure](https://firebase.google.com/docs/android/play-data-disclosure): service identifiers and diagnostics; declarations must reflect the actual bundled implementation.
- [Firebase privacy and security](https://firebase.google.com/support/privacy): provider handling and retention.

Before publication, reconcile the final app builds, in-app policy text and Play Data safety answers with these new disclosures. In particular, confirm the actual checked-country list, treatment of unknown age/country, local network/SIM access, teen ad settings and identifier handling, adult consent/default behavior, Firebase's non-advertising use and retention settings, local deletion control and notification behavior. The new source does not provide a country list or current code evidence; neither was invented. Families policies depend on local definitions of children, so allowing advertising identifiers for some 13–17-year-olds needs review against the actual country rules and SDK configuration. This report and policy make no compliance claim.

## URLs and compatibility

- Existing policy: `https://www.stoopidcartoons.com/en/privacy/`
- Shared disclosure: `https://www.stoopidcartoons.com/en/privacy/#apps-and-games`
- Shared subsections: `#apps-and-games-age`, `#apps-and-games-analytics`, `#apps-and-games-reminders`, and the other existing subsection suffixes.
- Old `#orbit-grill` and all twelve `#orbit-grill-{subsection}` fragments remain valid compatibility anchors on every language route.
- The existing site canonical host configuration without `www` is preserved.

## Changed files

- `src/data/privacy/{en,de,fr,it,es,pt,sr,hr,nl,pl,ro}.json`: latest shared age, ad, consent, Firebase, reminder and deletion disclosures and translations.
- `scripts/check-privacy.mjs`: coverage of the new age groups, thresholds, SIM-country disclosure, privacy controls and stale-English-claim checks, in addition to the existing route/anchor checks.
- `docs/GENERAL_PRIVACY_REVIEW.md`: current source, changes, evidence limits and validation. The renderer and old fragment aliases remain unchanged.

## Validation and publication

- Production build: 354 static pages, including all 11 privacy routes.
- TypeScript: `./node_modules/.bin/tsc --noEmit`.
- Generated pages: `node scripts/check-privacy.mjs`; checks all locale content keys, 8 general sections, 12 shared subsections, headings, dates, resource and internal links, translated text, new and legacy anchors, age thresholds and privacy controls. English checks reject old default-off/adult-only wording and require the new conditional consent behavior. Checks also reject individual product names in disclosure content.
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
