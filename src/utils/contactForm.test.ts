import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, buildWhatsAppHref, validateContactForm } from './contactForm';

test('validateContactForm rejects empty or invalid inputs', () => {
  const errors = validateContactForm({ name: 'A', email: 'pas-un-email', need: 'court' });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.need);
});

test('validateContactForm accepts valid input with no errors', () => {
  const errors = validateContactForm({
    name: 'Camille Martin',
    email: 'camille@exemple.fr',
    need: 'Automatiser le suivi des réservations du restaurant.',
  });
  assert.deepEqual(errors, {});
});

test('buildMailtoHref encodes subject and body accurately', () => {
  const href = buildMailtoHref('benbalona0@gmail.com', {
    name: 'Camille Martin',
    email: 'camille@exemple.fr',
    need: 'Suivi des demandes entrantes.',
  });
  assert.ok(href.startsWith('mailto:benbalona0@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Camille Martin')));
  assert.ok(href.includes(encodeURIComponent('Suivi des demandes entrantes.')));
});

test('buildWhatsAppHref strips formatting and encodes optional message', () => {
  assert.equal(buildWhatsAppHref('+229 0159322110'), 'https://wa.me/2290159322110');
  assert.equal(
    buildWhatsAppHref('229 0159322110', 'Bonjour Ben, projet n8n'),
    'https://wa.me/2290159322110?text=Bonjour%20Ben%2C%20projet%20n8n'
  );
});

