import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newest } from './download.js';

const apk = { name: 'FunX-1.2.0.apk', size: 33_700_000, browser_download_url: 'https://github.com/x/FunX-1.2.0.apk' };

test('the button gets the app file of the newest release', () => {
  const notes = { name: 'notes.txt', size: 1, browser_download_url: 'https://github.com/x/notes.txt' };
  assert.deepEqual(newest({ tag_name: 'v1.2.0', assets: [notes, apk] }), {
    url: 'https://github.com/x/FunX-1.2.0.apk',
    about: 'Version 1.2.0, 34 MB',
  });
});

test('no app file, or an answer that is not a release: the page stays as it is', () => {
  assert.equal(newest({ tag_name: 'v1.2.0', assets: [] }), undefined);
  assert.equal(newest({ message: 'API rate limit exceeded' }), undefined);
});
