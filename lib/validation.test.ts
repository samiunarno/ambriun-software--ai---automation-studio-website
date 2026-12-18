import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateLeadForm,
  validateNewsletterEmail,
  generateLeadReference,
  filterCaseStudies,
  filterInsights,
} from './validation';
import { HOME_STATS, WORK_STATS, SITE_INFO, TEAM_MEMBERS } from '../content/site';
import { SERVICES } from '../content/services';
import { findCaseStudyBySlug } from '../content/work';
import { findInsightBySlug } from '../content/insights';

test('validateLeadForm rejects empty or invalid required inputs with clear field errors', () => {
  const res = validateLeadForm({
    need: '',
    fullName: 'A',
    workEmail: 'not-an-email',
    phoneWhatsapp: '12',
    budget: 'Invalid',
    timeline: 'Invalid',
    projectDetails: 'short',
    requestNda: true,
  });

  assert.equal(res.success, false);
  assert.ok(res.errors.need);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.workEmail);
  assert.ok(res.errors.phoneWhatsapp);
  assert.ok(res.errors.budget);
  assert.ok(res.errors.timeline);
  assert.ok(res.errors.projectDetails);
});

test('validateLeadForm accepts valid B2B inquiry with required fields and optional details', () => {
  const res = validateLeadForm({
    need: 'ERP',
    fullName: 'Tariq Rahman',
    workEmail: 'tariq@dhakatrading.com',
    phoneWhatsapp: '+880 1711-000111',
    company: 'Dhaka Trading Co.',
    budget: '$5,000 – $9,999',
    timeline: 'Within 1 month',
    projectDetails: 'Multi-branch retail inventory and integrated POS across 4 Dhaka outlets.',
    requestNda: true,
  });

  assert.equal(res.success, true);
  assert.equal(res.data?.requestNda, true);
  assert.equal(res.data?.company, 'Dhaka Trading Co.');

  const minimalRes = validateLeadForm({
    need: 'Website',
    fullName: 'Farhana Akter',
    workEmail: 'farhana@retailbd.com',
    phoneWhatsapp: '',
    company: '',
    budget: '',
    timeline: '',
    projectDetails: 'Need a clean bilingual WordPress store for 60 apparel SKUs.',
    requestNda: false,
  });
  assert.equal(minimalRes.success, true);
});

test('validateNewsletterEmail validates email syntax', () => {
  assert.equal(validateNewsletterEmail('founder@company.com').valid, true);
  assert.equal(validateNewsletterEmail('bad-email').valid, false);
});

test('generateLeadReference formats deterministic reference IDs', () => {
  const ref = generateLeadReference(42);
  assert.match(ref, /^BBL-\d{4}-0042$/);
});

test('filterCaseStudies and findCaseStudyBySlug work across live slugs and short aliases', () => {
  const all = filterCaseStudies('All');
  const web = filterCaseStudies('Web');
  const erp = filterCaseStudies('ERP');
  assert.equal(all.length, 3);
  assert.equal(web.length, 2);
  assert.equal(erp.length, 1);
  assert.equal(
    findCaseStudyBySlug('seitanwatch-custom-ecommerce-website')?.client,
    'Seitanwatch',
  );
  assert.equal(findCaseStudyBySlug('zyverra-textile')?.client, 'Zyverra Textile');
});

test('filterInsights and findInsightBySlug match live categories and slugs', () => {
  const erpArticles = filterInsights('ERP', '');
  assert.equal(erpArticles.length, 1);
  assert.equal(erpArticles[0]?.slug, 'go-vs-php-choosing-the-right-stack-for-your-saas-in-2026');

  const hrmSearch = filterInsights('All', 'payroll');
  assert.ok(hrmSearch.some((a) => a.category === 'HRM'));

  assert.equal(
    findInsightBySlug('7-signs-your-business-has-outgrown-manual-management-systems')?.category,
    'Business',
  );
});

test('single-source-of-truth company statistics, services, team and contact info are consistent', () => {
  for (const stat of [...HOME_STATS, ...WORK_STATS]) {
    assert.ok(stat.value > 0, `Stat ${stat.label} must be > 0`);
  }
  assert.equal(SITE_INFO.phoneDisplay, '+88 01352578932');
  assert.equal(SERVICES.length, 7);
  assert.equal(TEAM_MEMBERS.length, 8);
});
