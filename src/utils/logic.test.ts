import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsappInquiryMessage,
  buildWhatsappUrl,
  getContactWhatsappUrl,
  sanitizeWhatsappNumber,
} from './whatsapp';
import { CONTACT_CONFIG } from '../data/contact';
import { PACKAGES } from '../data/packages';
import {
  DRAWER_LINKS,
  HERO_BACKGROUND_IMAGES,
  TERMS_ITEMS,
} from '../data/siteContent';
import { getTranslations } from '../i18n';
import { STATISTICS } from '../data/statistics';
import {
  WHATSAPP_REVIEWS,
  getWhatsappReviewImageSrc,
} from '../data/testimonials';
import { TRANSFORMATIONS } from '../data/transformations';
import { sliceUnicodeChars, splitTypedBrand } from './typewriter';

test('terms content has exact 5 bilingual clauses and session-only confirmation notice', () => {
  assert.equal(TERMS_ITEMS.length, 5);
  assert.match(
    TERMS_ITEMS[1].text.en,
    /depending on individual commitment.*No specific results are guaranteed/i
  );

  const en = getTranslations('en');
  const ar = getTranslations('ar');
  assert.equal(en.terms.continueButton, 'I AGREE & CONTINUE');
  assert.equal(
    en.terms.agreementLabel,
    'I have read and agree to the terms and conditions above.'
  );
  assert.equal(
    ar.terms.agreementLabel,
    'لقد قرأت وأوافق على الشروط والأحكام المذكورة أعلاه.'
  );
  assert.doesNotMatch(en.terms.localNotice, /saved locally/i);
});

test('whatsapp utilities sanitize phone numbers and resolve direct wa.me links', () => {
  assert.equal(sanitizeWhatsappNumber('+20 100-000-0000'), '201000000000');

  const proPackage = PACKAGES.find((p) => p.id === 'pro');
  const vipPackage = PACKAGES.find((p) => p.id === 'vip');
  assert.ok(proPackage);
  assert.ok(vipPackage);

  const enMsg = buildWhatsappInquiryMessage('en', proPackage);
  assert.match(enMsg, /PRO/);
  assert.match(enMsg, /3,000 EGP/);
  assert.match(enMsg, /90 DAYS/);

  const arMsg = buildWhatsappInquiryMessage('ar', vipPackage);
  assert.match(arMsg, /VIP/);
  assert.match(arMsg, /4,500 EGP/);
  assert.match(arMsg, /90 يوم \(3 شهور\)/);

  const url = buildWhatsappUrl('+20 100 000 0000', enMsg);
  assert.ok(url.startsWith('https://wa.me/201000000000?text='));

  assert.equal(
    getContactWhatsappUrl(CONTACT_CONFIG, 'en'),
    'https://wa.me/message/DBDJ5IW7JLDFE1'
  );

  const proEnUrl = getContactWhatsappUrl(CONTACT_CONFIG, 'en', proPackage);
  assert.ok(proEnUrl.startsWith('https://wa.me/message/DBDJ5IW7JLDFE1?text='));
  const decodedEnText = decodeURIComponent(proEnUrl.split('?text=')[1] ?? '');
  assert.match(decodedEnText, /PRO/);
  assert.match(decodedEnText, /3,000 EGP/);
  assert.match(decodedEnText, /90 DAYS/);

  const vipArUrl = getContactWhatsappUrl(CONTACT_CONFIG, 'ar', vipPackage);
  assert.ok(vipArUrl.startsWith('https://wa.me/message/DBDJ5IW7JLDFE1?text='));
  const decodedArText = decodeURIComponent(vipArUrl.split('?text=')[1] ?? '');
  assert.match(decodedArText, /VIP/);
  assert.match(decodedArText, /4,500 EGP/);
  assert.match(decodedArText, /90 يوم \(3 شهور\)/);

  assert.ok(CONTACT_CONFIG.tiktokUrl.includes('coach_4mgad'));
  assert.ok(CONTACT_CONFIG.instagramUrl.includes('coach_4mgad'));
  assert.ok(CONTACT_CONFIG.facebookUrl.includes('facebook.com/share/1FQmiK1Vq1'));
});

test('all packages are 90 days with exact pricing, labels, features, drawer has no store, and both hero photos exist', () => {
  const basic = PACKAGES.find((p) => p.id === 'basic');
  const pro = PACKAGES.find((p) => p.id === 'pro');
  const vip = PACKAGES.find((p) => p.id === 'vip');

  assert.equal(basic?.priceEgp, 1500);
  assert.equal(pro?.priceEgp, 3000);
  assert.equal(vip?.priceEgp, 4500);
  assert.equal(pro?.highlighted, true);
  assert.equal(pro?.badge?.en, 'MOST POPULAR');
  assert.equal(pro?.featuresHeading?.en, 'EVERYTHING IN BASIC, PLUS');
  assert.equal(vip?.featuresHeading?.en, 'EVERYTHING IN PRO, PLUS');
  assert.equal(basic?.features.en.length, 6);
  assert.equal(pro?.features.en.length, 6);
  assert.equal(vip?.features.en.length, 7);
  assert.equal(basic?.features.ar.length, 6);
  assert.equal(pro?.features.ar.length, 6);
  assert.equal(vip?.features.ar.length, 7);

  for (const pkg of PACKAGES) {
    assert.equal(pkg.duration.en, '90 DAYS');
    assert.equal(pkg.duration.ar, '90 يوم (3 شهور)');
    assert.equal(pkg.ctaLabel.en, 'CHOOSE THIS PLAN');
    assert.equal(pkg.ctaLabel.ar, 'اشترك في الباقة');
    const serialized = JSON.stringify(pkg);
    assert.doesNotMatch(serialized, /\b(45|135)\b/);
  }

  assert.equal(
    DRAWER_LINKS.some((link) => link.id.toLowerCase().includes('store')),
    false
  );
  assert.equal(DRAWER_LINKS.length, 6);
  assert.equal(HERO_BACKGROUND_IMAGES.length, 2);
  assert.equal(HERO_BACKGROUND_IMAGES[0].src, '/assets/aistudio/hhhhhh_ba87f3bf.jpeg');
  assert.equal(HERO_BACKGROUND_IMAGES[1].src, '/assets/aistudio/joljljjljjlj_fb3720a3.jpeg');
});

test('typewriter utilities slice Arabic/English safely and split COACH AMGAD segments', () => {
  assert.equal(sliceUnicodeChars('القاهرة، مصر', 0), '');
  assert.equal(sliceUnicodeChars('القاهرة، مصر', 7), 'القاهرة');
  assert.equal(sliceUnicodeChars('CAIRO, EGYPT', 5), 'CAIRO');

  assert.deepEqual(splitTypedBrand(3), {
    firstPart: 'COA',
    secondPart: '',
    isComplete: false,
  });
  assert.deepEqual(splitTypedBrand(8), {
    firstPart: 'COACH ',
    secondPart: 'AM',
    isComplete: false,
  });
  assert.deepEqual(splitTypedBrand(11), {
    firstPart: 'COACH ',
    secondPart: 'AMGAD',
    isComplete: true,
  });

  assert.equal(STATISTICS.length, 3);
  assert.equal(STATISTICS[0].value.ar, '+959');
  assert.equal(STATISTICS[1].value.ar, '5+');
  assert.equal(STATISTICS[2].value.ar, '24/7');

  assert.equal(WHATSAPP_REVIEWS.length, 6);
  for (const review of WHATSAPP_REVIEWS) {
    assert.equal(review.isPlaceholder, false);
    const resolved = getWhatsappReviewImageSrc(review.filename);
    assert.ok(resolved.startsWith('/assets/aistudio/'));
  }
  assert.equal(
    getWhatsappReviewImageSrc('review-01.png'),
    '/images/whatsapp-reviews/review-01.png'
  );
  assert.equal(getWhatsappReviewImageSrc('  '), '');
  assert.equal(getTranslations('en').testimonials.heading, 'WHAT THEY SAY ABOUT US');
  assert.equal(getTranslations('ar').testimonials.heading, 'قالوا عنّا');

  assert.equal(TRANSFORMATIONS.length, 4);
  for (const item of TRANSFORMATIONS) {
    assert.equal(item.isPlaceholder, false);
    assert.ok(item.src.startsWith('/assets/aistudio/'));
  }
});
