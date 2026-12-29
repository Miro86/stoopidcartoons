import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const source = readFileSync(new URL('../src/utils/translations.ts', import.meta.url), 'utf8');
const locales = [...source.match(/export const locales = \[([\s\S]*?)\] as const/)[1].matchAll(/"([a-z]{2})"/g)].map((match) => match[1]);
const root = new URL('../', import.meta.url);
const updated = readFileSync(new URL('src/data/privacy.ts', root), 'utf8').match(/privacyUpdated = '([^']+)'/)[1];
const english = JSON.parse(readFileSync(new URL('src/data/privacy/en.json', root), 'utf8'));
const expectedIds = ['overview', 'age', 'families', 'local-data', 'advertising', 'ad-choices', 'analytics', 'crashes', 'reminders', 'permissions', 'providers', 'retention'];
const resources = ['https://policies.google.com/privacy', 'https://policies.google.com/technologies/partner-sites', 'https://firebase.google.com/support/privacy', 'https://myadcenter.google.com/'];

for (const locale of locales) {
  const policy = JSON.parse(readFileSync(new URL(`src/data/privacy/${locale}.json`, root), 'utf8'));
  assert.deepEqual(Object.keys(policy).sort(), Object.keys(english).sort(), `${locale}: missing content keys`);
  assert.equal(policy.sections.length, 8, `${locale}: general coverage`);
  assert.deepEqual(policy.appSections.map(({ id }) => id), expectedIds, `${locale}: shared app and game coverage`);
  assert.equal(policy.resourceLabels.length, resources.length);
  for (const [index, section] of [...policy.sections, ...policy.appSections].entries()) {
    assert.ok(section.title.trim() && section.body.trim(), `${locale}: empty section`);
    if (locale !== 'en') {
      assert.notEqual(section.body, [...english.sections, ...english.appSections][index].body, `${locale}: English fallback`);
    }
  }

  const html = readFileSync(new URL(`dist/${locale}/privacy/index.html`, root), 'utf8');
  assert.ok(html.includes(`<html lang="${locale}">`));
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  assert.equal([...html.matchAll(/<h2\b/g)].length, 3);
  assert.equal([...html.matchAll(/<h3\b/g)].length, 20);
  assert.ok(html.includes(`datetime="${updated}"`));
  assert.ok(html.includes('href="mailto:stoopidcartoons@gmail.com"'));
  assert.ok(policy.appsTitle.trim() && policy.appsIntro.includes('StoopidCartoons'));
  const sections = Object.fromEntries(policy.appSections.map((section) => [section.id, section.body]));
  for (const age of ['13', '17', '18']) assert.ok(sections.age.includes(age), `${locale}: age group ${age}`);
  for (const age of ['13', '16', '17', '18']) assert.ok(sections.advertising.includes(age), `${locale}: ad eligibility ${age}`);
  assert.ok(/sim/i.test(sections.advertising), `${locale}: local country source`);
  for (const id of ['ad-choices', 'analytics', 'crashes', 'retention']) {
    assert.ok(sections[id].includes('Settings → Privacy'), `${locale}: privacy controls in ${id}`);
  }
  assert.ok(sections.analytics.includes('Android') && sections.crashes.includes('Android'), `${locale}: diagnostics disclosure`);
  assert.ok(!JSON.stringify(policy).includes('Cowboy Duel'), `${locale}: product-specific scope`);
  if (locale === 'en') {
    assert.ok(!/off by default|adult-only|Under-18|Change age answer|Manage advertising privacy|Prefer not to say/.test(JSON.stringify(policy)), 'stale age/consent claims');
    assert.ok(sections.analytics.includes('Where prior consent is not required, they are on until you switch them off'));
    assert.ok(sections.crashes.includes('elsewhere they are on until you switch them off'));
    assert.ok(sections.advertising.includes('never personalized') && sections.advertising.includes('countries requiring parental permission'));
    assert.ok(sections.advertising.includes('never after refusal or an opt-out'));
    assert.ok(sections.analytics.includes('not for advertising') && sections.crashes.includes('not used for advertising'));
    assert.ok(sections.retention.includes('does not automatically erase information already sent to Google'));
  }
  assert.ok(!html.includes('com.stoopidcartoons.orbitgrill'));
  assert.ok(!Object.keys(policy).some((key) => key.startsWith('orbit')));
  assert.ok(!JSON.stringify(policy.appSections).includes('Orbit Grill'));
  assert.ok(html.includes(`rel="canonical" href="https://stoopidcartoons.com/${locale}/privacy/"`));
  assert.ok(!/Orbital Grill|TODO|PLACEHOLDER|google-services\.json|OrbitPrivacy|M11A|M11B|configuration\/private|AIza[\w-]{30,}|-----BEGIN .*PRIVATE KEY-----/.test(html), `${locale}: unintended public content`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${locale}: duplicate IDs`);
  assert.ok(ids.includes('apps-and-games'));
  assert.ok(ids.includes('orbit-grill'));
  for (const id of expectedIds) {
    assert.ok(ids.includes(`apps-and-games-${id}`), `${locale}: missing shared anchor ${id}`);
    assert.ok(ids.includes(`orbit-grill-${id}`), `${locale}: missing legacy anchor ${id}`);
  }
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), `${locale}: broken anchor ${href}`);
    if (href.startsWith('/')) {
      const [path] = href.split(/[?#]/);
      assert.ok(existsSync(new URL(`dist${path}${path.endsWith('/') ? 'index.html' : ''}`, root)), `${locale}: broken route ${href}`);
    }
  }
  for (const url of resources) assert.ok(html.includes(`href="${url}"`));
  for (const lang of locales) assert.ok(html.includes(`/${lang}/privacy/`), `${locale}: missing language route ${lang}`);
}
console.log(`PASS: ${locales.length} privacy routes; complete localized sections, heading hierarchy, dates, anchors, language navigation, resource links and public-content checks.`);
