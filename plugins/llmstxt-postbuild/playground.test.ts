import assert from 'node:assert/strict';
import test from 'node:test';
import { parseFilesMap } from './utils/playground';

test('keeps the last framework without a trailing comma', () => {
  const files = parseFilesMap(`files={{
    react: { 'buttons.tsx': 'react/buttons.tsx', },
    html: { 'buttons.html': 'html/buttons.html', }
  }}`);

  assert.deepEqual(files, { react: ['buttons.tsx'], html: ['buttons.html'] });
});
