# Privacy policy and Orbit Grill — REVIEW

**Current scope (2026-12-29):** the policy now covers all StoopidCartoons apps and games under the owner's confirmation of identical service practices. See [GENERAL_PRIVACY_REVIEW.md](GENERAL_PRIVACY_REVIEW.md). The original review below is retained as historical implementation evidence.

Prepared locally on **2026-12-23**. **Not published or deployed.** No Orbit Grill files, Google Play, AdMob or Firebase settings were changed.

## Result and URLs

The general privacy policy remains applicable to all StoopidCartoons products, websites and services. It now explains product differences, legal bases, consent withdrawal, proportionate collection, support retention, international processing, security, parental requests and location-dependent rights, including access, correction, deletion, restriction, objection, portability, targeted-advertising opt-outs and complaints to a competent authority. The previous blanket statement that personal data is never sold was replaced with language that accommodates applicable US advertising definitions without asserting a particular legal classification.

The new **Orbit Grill — Application-Specific Privacy Information** section contains 12 subsections covering gameplay without accounts, age selection, families, local storage, AdMob, UMP choices, optional Firebase Analytics, optional Crashlytics, local reminders, permissions, providers and retention/deletion. It distinguishes advertising SDK measurement and crash diagnostics from the two optional Firebase settings. Contact email, dated revision information, provider links and navigable anchors are visible without JavaScript or a consent action.

- Existing English route: https://www.stoopidcartoons.com/en/privacy/
- Direct disclosure: https://www.stoopidcartoons.com/en/privacy/#orbit-grill
- Every existing locale has the same anchor: `/{lang}/privacy/#orbit-grill`.
- Existing SEO configuration uses the canonical host `https://stoopidcartoons.com` without `www`; that configuration was preserved. Hosting redirects were not changed or verified by deploying.

English was implemented first, then the complete policy was translated into German (`de`), French (`fr`), Italian (`it`), Spanish (`es`), Portuguese (`pt`), Serbian Cyrillic (`sr`), Croatian (`hr`), Dutch (`nl`), Polish (`pl`) and Romanian (`ro`). No locales were added. The game remains English-only; translated web pages retain the actual English game labels such as **Settings → Manage advertising privacy** and **Settings → Change age answer**. Existing privacy content contained no application-specific disclosures to remove. General product coverage was retained; all existing terms and SEO translation blocks were checked against Git HEAD and are unchanged.

## Changed files

| File | Purpose |
| --- | --- |
| `src/pages/[lang]/privacy.astro` | Use the privacy-specific renderer at the existing routes. |
| `src/components/PrivacyPolicy.astro` | Semantic headings, date, navigation, direct anchors, readable single-column cards and resource links; styling scoped to privacy. |
| `src/data/privacy.ts` | Typed locale map, shared revision date and fixed provider resource URLs. |
| `src/data/privacy/en.json` | English general and Orbit Grill policy. |
| `src/data/privacy/de.json` | German translation. |
| `src/data/privacy/fr.json` | French translation. |
| `src/data/privacy/it.json` | Italian translation. |
| `src/data/privacy/es.json` | Spanish translation. |
| `src/data/privacy/pt.json` | Portuguese translation. |
| `src/data/privacy/sr.json` | Serbian Cyrillic translation. |
| `src/data/privacy/hr.json` | Croatian translation. |
| `src/data/privacy/nl.json` | Dutch translation. |
| `src/data/privacy/pl.json` | Polish translation. |
| `src/data/privacy/ro.json` | Romanian translation. |
| `src/utils/legal-translations-full.ts` | Replace old privacy copies with adapters to the new source; leave terms and SEO unchanged. |
| `scripts/check-privacy.mjs` | Repeatable checks of generated localized privacy content, headings, navigation, anchors and unintended internal content. |
| `docs/PRIVACY_POLICY_REVIEW.md` | Review evidence, open decisions and preview instructions. |

The pre-existing `.DS_Store` modification was left alone. Build-generated changes in tracked `.astro`/Vite cache files are excluded from the implementation. No dependencies, tracking SDKs, website integrations, global branding or unrelated page components were added or changed.

## Orbit Grill implementation reviewed read-only

Source project: `/Users/miro/Desktop/Orbital grill/orbit_grill`. This review inspected code, a merged release manifest, permissions in the existing release-shaped APK, and recorded project evidence. It did **not** rerun the game's tests, network captures, emulator sessions or physical-device tests. Source and release documentation are evidence of the implementation and intended production behavior, not certification of the eventual live release.

| Practice | Evidence inspected and conclusion |
| --- | --- |
| Product identity, family audience, English-only game; no account or cloud save | `docs/M11A_PRODUCTION_SERVICES.md`, `docs/M11A2_REVIEW_PACKAGE.md`, `docs/M11B_RELEASE_PREPARATION.md`, local profile and settings code. Core play does not require contact information or internet. |
| Neutral age selection; number not retained | `game/ui/privacy/age_screen.gd` clears the entered number after classification; `game/services/privacy/audience.gd` defines adult as 18+, treats other classifications restrictively; `game/ui/settings/settings_store.gd` retains only the category. |
| Age correction preserves progress and resets opt-ins on category change | `settings_store.gd: correct_audience`, `game/ui/boot/game_boot.gd: _apply_age_correction`. Same-category answers leave settings unchanged. |
| Adult → restricted shuts services down and purges queued data | `game_boot.gd`, `game/services/privacy/privacy_bridge.gd`, `tools/android/OrbitPrivacy.java`. Restart when needed; local telemetry cleanup. Existing UMP consent records persist. Project review packages record emulator checks. No promise to delete previously transmitted records. |
| Both Firebase settings off by default, independently gated | Settings defaults, `game/services/firebase/firebase_bridge.gd`, `tools/android/OrbitFirebase.java`, `tools/m11_configure.py` and merged release manifest. Firebase auto-init provider absent; collection and storage defaults false; advertising-ID collection and automatic screen reporting false. |
| Actual analytics events | `game/services/analytics/analytics_service.gd` allowlists level start/completion/failure, booster use, tutorial/chapter/galaxy completion and ad result, with typed content IDs and numeric parameters. Firebase may add automatic events and pseudonymous identifiers. |
| Disabling telemetry | Firebase bridge resets local Analytics data and deletes unsent Crashlytics reports. Native Crashlytics is included. M11-B documents successful Java/native crash upload responses but no console inspection. |
| Local save | Profile schema, profile service, game profile, settings store and M11 documentation cover progression, economy, inventory, cosmetic selections, tutorials, reminders and preferences. |
| Android backup | Existing merged `standardRelease` manifest has `allowBackup=false`; manufacturer transfer/restoration behavior is not independently certified. |
| Advertising and consent | M11-A/A2 documentation, privacy bridge and app boot code: adult-only SDK path; requests depend on UMP eligibility. European and US-state messages were retrieved in recorded emulator tests. Ads described as intended production behavior, not internal test ads. |
| Local reminders | `game/services/notifications/notification_service.gd`, Android scheduler and documented reminder implementation: lives regenerated and daily rewards; off by default, local scheduling, no FCM. |
| Permissions | Read packaged permissions with Android `aapt2 dump permissions` on `build/m11b_r/orbit_grill-release_test.apk`. Includes internet/network, vibration, notifications, advertising IDs, basic phone state, wake lock/foreground service and private receiver permission. No GPS/location, contacts, camera, microphone, photo-library or billing permission. The basic phone-state permission is explicitly acknowledged in the policy. |

The merged manifest was read from `build/m11b_r/project/android/build/build/intermediates/merged_manifests/standardRelease/processStandardReleaseManifest/AndroidManifest.xml`. No private configuration, signing files or credentials were needed to write the website. Such files were not copied to the website.

## Official sources reviewed

Reviewed online on 2026-12-23. These references support the disclosure review; they do not establish compliance on their own.

| Official source | Relevance |
| --- | --- |
| [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311) | Publicly accessible privacy policy and transparent data handling. |
| [Google Play Data safety requirements](https://support.google.com/googleplay/android-developer/answer/10787469) | App-wide declaration, including third-party SDK processing and appropriate collection/sharing categories. |
| [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335) | Mixed audiences, neutral age screening and protection of children and users of unknown age. |
| [Mobile Ads SDK data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure) | Advertising information, measurement and diagnostics. |
| [UMP integration](https://developers.google.com/admob/android/privacy) | Updated consent information, ad-request eligibility and privacy-options entry point. |
| [GMA Next-Gen data disclosure](https://developers.google.com/admob/android/next-gen/privacy/play-data-disclosure) | Additional review because this project uses Next-Gen: advertising interactions, diagnostics and identifiers. Current documentation describes a newer SDK than the project; review the bundled version before release. |
| [GMA Next-Gen UMP integration](https://developers.google.com/admob/android/next-gen/privacy) | Consent flow for the relevant SDK family. |
| [Firebase Android data disclosure](https://firebase.google.com/docs/android/play-data-disclosure) | Crashlytics, Installations and Sessions data and Analytics-related considerations. |
| [Firebase privacy and security](https://firebase.google.com/support/privacy) | Provider processing and retention. Crashlytics describes 90 days before removal begins; the policy does not promise immediate erasure on day 90. |
| [Google Privacy Policy](https://policies.google.com/privacy) | Provider processing, retention, controls and international processing. |
| [Google partner sites/apps information](https://policies.google.com/technologies/partner-sites) | Processing when Google services are used within apps. |
| [Google My Ad Center](https://myadcenter.google.com/) | Additional advertising controls. |

The four public-facing resource links were checked over HTTP: Google Privacy Policy, partner information and Firebase privacy returned **200**. My Ad Center returned redirects ending in **200**; a cookie-less request reached Google's blocked-cookies help page. Its interactive settings may require browser cookies and Google account state. The website policy itself has no such access requirement.

## Owner confirmation before publication

1. **Revision date:** the local draft displays **December 23, 2026**, localized on each page. Confirm this is the intended publication revision date, or update `privacyUpdated` in `src/data/privacy.ts` before publishing. This is not recorded as owner-approved.
2. **Final production build:** game release preparation remains in REVIEW and existing packages use test ad units. Confirm that the eventual production release preserves the reviewed adult-only gating, manifest defaults, opt-ins, local reminders, permissions and no-account/offline behavior. Live ad-unit activation and production account configuration were not verified or changed.
3. **Firebase retention/configuration:** actual Analytics project retention, Google Signals, any exports and console receipt of reports were not inspected. The public text deliberately promises no fixed Analytics period. Confirm the intended shortest appropriate setting and account for any additional exports. Crashlytics retention wording is based on current provider documentation, not a customized project guarantee.
4. **Advertising messages and legal characterization:** European and US-state messages are documented as configured and retrieved in project evidence. Confirm final regional availability, consent/opt-out behavior, any mediation or additional partners, and whether processing constitutes sale/sharing under applicable laws. The policy does not assert a blanket exemption.
5. **Age correction and child protection:** a child can correct the answer to adult. The project explicitly flags this for review. Assess applicable age-verification requirements, Play Age Signals requirements where applicable, and whether unrestricted re-answering is suitable for this family game. An age screen alone does not establish COPPA, GDPR or Families compliance.
6. **Basic phone-state permission:** the existing ad SDK declares `READ_BASIC_PHONE_STATE`. The policy acknowledges it rather than claiming no phone-related permission. Confirm the exact bundled SDK's use and whether the permission is necessary before release; the game was not modified.
7. **Support and general service practices:** confirm support handling, practical deletion workflow, applicable legal bases, international-transfer safeguards and that the general product disclosures remain accurate for all existing products. No retention period or registered company/address was invented.
8. **Local data removal:** Android backup is disabled, but physical-device and manufacturer migration/restore behavior was not tested. Confirm behavior on supported devices if stronger removal promises are desired.
9. **Translation review:** full translations are implemented, with no English body fallbacks. Have the owner or qualified local reviewers confirm legal terminology and tone before publishing; the build and structural checks do not certify legal equivalence.

These review questions are kept here, not embedded as placeholders in the public policy. No publication approval was requested or assumed.

## Google Play Data safety reconciliation and remaining concerns

- The draft in `docs/M11A_PRODUCTION_SERVICES.md` §10 must be checked against the final app as a whole. Adult-only collection still belongs in the declaration; restricted players' behavior does not justify a blanket “no data collected” answer.
- Approximate location from IP, app interactions, advertising diagnostics/crash logs and device/other identifiers need to reflect AdMob processing. Optional Firebase Crashlytics being off does not mean the advertising SDK has no crash diagnostics.
- Distinguish optional Firebase collection from SDK processing when adult ads operate. Recheck the draft's “optional: no” answers using Google's current form definitions and the final consent/refusal paths; do not infer optionality solely from the two settings switches.
- Include Firebase installation/session identifiers and native crash data where enabled, not only custom gameplay events. Do not label pseudonymous analytics as fully anonymous or claim it contains no identifiers.
- “Shared” classifications and any service-provider exception require review against actual contracts and purposes. Advertising consent/refusal does not automatically mean every form of measurement stops.
- Use `stoopidcartoons@gmail.com` for privacy/deletion requests as disclosed. No game account or account-deletion feature should be declared. Establish how transmitted pseudonymous records will be identified and requests handled where feasible.
- Current Next-Gen documentation describes a newer SDK than the project's recorded version. Reconcile documentation with the final bundled SDK and current Play/Families requirements; no SDK or account setting was silently changed.
- There is no assertion of full legal compliance, policy acceptance or production certification. No inherent conflict requiring a change to the stated adult-only strategy was identified, but final Play declarations, age-screen adequacy, exact SDK behavior and owner settings remain review items.
- Existing website analytics remain as implemented. The game switches govern game services, not the website's pre-existing analytics integration. Wider website consent changes were outside the requested scope.

## Validation

| Check | Result |
| --- | --- |
| `npm run build` | PASS: 354 static pages, including all 11 privacy pages. Existing Vite warning about unused imports in Astro's dependency; no build failure. |
| `./node_modules/.bin/tsc --noEmit` | PASS. |
| `node scripts/check-privacy.mjs` | PASS: 11 locale routes, 8 general and 12 Orbit Grill subsections each, matching content keys and stable section IDs, localized text, date, contact, heading hierarchy, unique IDs, internal routes and anchors, resource links and language links. |
| Headless Chrome, all locales | PASS: 33 combinations at 1440px, 390px and 320px widths; no horizontal page overflow, visible content, one h1, nonempty link names and readable paragraph sizing. English anchor navigation tested at each width; disclosure remains visible with JavaScript disabled. |
| Visual inspection | English desktop and Serbian mobile screenshots inspected; existing branding and responsive header retained. Screenshots also saved for English mobile and Serbian desktop. |
| Terms/SEO comparison | PASS: all 11 existing terms blocks and SEO blocks unchanged against HEAD. Original policy had no product-specific sections. |
| Public output | No tested internal project filenames, credentials/key patterns, private configuration references or wrong game name in generated privacy pages. No game configuration was copied. This targeted check is not a universal secret-detection guarantee. |
| `git diff --check` | PASS. |
| Existing lint/test commands | No lint or test scripts are configured in the website's package.json. Type checking and the added generated-page check were run; no nonexistent command is reported as passed. |

Browser evidence from this session is stored outside the repository at `/private/tmp/stoopidcartoons-privacy-review/`: `results.json`, `en-1440.png`, `en-390.png`, `sr-1440.png`, `sr-390.png`. The temporary browser checker is `/private/tmp/stoopidcartoons-privacy-browser.mjs`. Automated checks do not replace a full screen-reader audit or native-language legal review.

## Local preview and repeatable checks

From the website root:

```sh
cd /Users/miro/Desktop/SC/stoopidcartoons
npm run build
./node_modules/.bin/tsc --noEmit
node scripts/check-privacy.mjs
npm run preview -- --host 127.0.0.1 --port 4321
```

Open http://127.0.0.1:4321/en/privacy/ or http://127.0.0.1:4321/en/privacy/#orbit-grill. Replace `en` with `de`, `fr`, `it`, `es`, `pt`, `sr`, `hr`, `nl`, `pl` or `ro` to review the translations. Use the language selector, table of contents and subsection links. Check narrower browser widths and keyboard focus. Stop the server with Ctrl+C.

For editing with automatic reload, use `npm run dev -- --host 127.0.0.1 --port 4321` instead of the preview command. Preview serves the last build, so rebuild after changes. Existing dependencies were already installed; on a clean checkout install the lockfile dependencies with `npm ci` first. Restricted environments may require permission to bind the local port. Neither preview command publishes anything.
