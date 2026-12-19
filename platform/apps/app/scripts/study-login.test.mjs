import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { b64url, verifierFrom, stateFrom, challengeFromDigest, checkCallback, isExpiring, tokensFromResponse, emailFromAccessToken, REFRESH_SKEW_MS, STUDY_REDIRECT, AUTHORIZE_URL, TOKEN_URL } from '../src/lib/study-pure.ts';

test('verifier from 64 bytes is 86 base64url characters, inside RFC 7636 43 to 128', () => {
  const v = verifierFrom(new Uint8Array(randomBytes(64)));
  assert.equal(v.length, 86);
  assert.match(v, /^[A-Za-z0-9_-]+$/);
});

test('b64url matches node for every tail length and strips padding', () => {
  for (let n = 0; n < 40; n++) {
    const b = new Uint8Array(randomBytes(n));
    assert.equal(b64url(b), Buffer.from(b).toString('base64url'));
  }
});

test('RFC 7636 appendix B test vector', () => {
  const verifier = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';
  const digest = new Uint8Array(createHash('sha256').update(verifier).digest());
  assert.equal(challengeFromDigest(digest), 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
});

test('state is random base64url and differs between calls', () => {
  const a = stateFrom(new Uint8Array(randomBytes(24)));
  const b = stateFrom(new Uint8Array(randomBytes(24)));
  assert.equal(a.length, 32);
  assert.notEqual(a, b);
});

test('callback: matching state gives the code', () => {
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?code=abc&state=xyz`, 'xyz'), { kind: 'code', code: 'abc' });
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?state=xyz&code=a%2Bb`, 'xyz'), { kind: 'code', code: 'a+b' });
});

test('callback: wrong, missing or unexpected state is an error', () => {
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?code=abc&state=xyy`, 'xyz'), { kind: 'error' });
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?code=abc&state=xyzz`, 'xyz'), { kind: 'error' });
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?code=abc`, 'xyz'), { kind: 'error' });
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?code=abc&state=xyz`, null), { kind: 'error' });
});

test('callback: error parameter and empty URL', () => {
  assert.deepEqual(checkCallback(`${STUDY_REDIRECT}?error=access_denied&state=xyz`, 'xyz'), { kind: 'error' });
  assert.deepEqual(checkCallback(STUDY_REDIRECT, 'xyz'), { kind: 'none' });
});

test('expiry maths: refresh inside the skew window', () => {
  assert.equal(isExpiring(1_000_000, 1_000_000 - REFRESH_SKEW_MS - 1), false);
  assert.equal(isExpiring(1_000_000, 1_000_000 - REFRESH_SKEW_MS), true);
  assert.equal(isExpiring(1_000_000, 1_000_001), true);
  assert.equal(isExpiring(1_000_000, 999_000, 0), false);
});

test('token response: expiry from expires_in, refresh kept when not rotated, junk rejected', () => {
  assert.deepEqual(tokensFromResponse({ access_token: 'a', refresh_token: 'r', expires_in: 100 }, 1000), { access: 'a', refresh: 'r', expiresAt: 101_000 });
  assert.equal(tokensFromResponse({ access_token: 'a', expires_in: 100 }, 1000, 'old')?.refresh, 'old');
  assert.equal(tokensFromResponse({ access_token: 'a' }, 0)?.expiresAt, 3_600_000);
  assert.equal(tokensFromResponse({}, 0), null);
  assert.equal(tokensFromResponse(null, 0), null);
});

test('email claim is read for display, bad tokens give null', () => {
  const body = Buffer.from(JSON.stringify({ email: 'a@b.hr' })).toString('base64url');
  assert.equal(emailFromAccessToken(`h.${body}.s`), 'a@b.hr');
  assert.equal(emailFromAccessToken('nope'), null);
});

test('endpoints are the Study Supabase ones and no dashes in them', () => {
  assert.equal(AUTHORIZE_URL, 'https://naxjubnedhrbhsuasayu.supabase.co/auth/v1/oauth/authorize');
  assert.equal(TOKEN_URL, 'https://naxjubnedhrbhsuasayu.supabase.co/auth/v1/oauth/token');
});
