import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const communitySource = readFileSync(new URL('./BuiltAroundGuide.astro', import.meta.url), 'utf8')
const homepageSource = readFileSync(new URL('../../pages/index.astro', import.meta.url), 'utf8')

test('community cards expose their complete surface as one accessible link', () => {
  assert.equal(communitySource.match(/<a\s+class="community-card[ "]/g)?.length, 2)
  assert.doesNotMatch(communitySource, /<div\s+class="community-card[ "]/)
  // Hover and focus come from the shared portfolio card class.
  assert.equal(communitySource.match(/class="community-card brand-card brand-interactive-card"/g)?.length, 2)
})

test('the homepage keeps seven sections in the agreed order, with the year-in-review band and the Crew scene', () => {
  // Sections sit inside the .home-rail wrapper; any indented component tag counts.
  // CrewRunForIt is a closing wink behind a button (15/11/2026), not an eighth section.
  // YearInReviewBand is a time-boxed feature strip under the hero (10/12/2026), not a section.
  const sections = [...homepageSource.matchAll(/^[ \t]+<([A-Z]\w+)/gm)].map((match) => match[1])
  assert.deepEqual(sections, ['HeroBanner', 'YearInReviewBand', 'StartHere', 'Essentials', 'McpProof', 'LatestContent', 'BuiltAroundGuide', 'ConsultingCta', 'CrewRunForIt'])
})
