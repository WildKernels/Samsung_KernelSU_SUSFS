import test from 'node:test';
import assert from 'node:assert/strict';
import { findBuildEntries, isMatchingReleaseAsset, isMatchingCiArtifact } from '../docs/app.mjs';

const catalog = {
  entries: [
    {
      model: 'SM-S928B',
      sourceBranch: 'SM-S928B-Oneui8.5',
      buildNumbers: ['S928BXXU5DZDP', 'S928BXXS6DZE1'],
    },
    {
      model: 'SM-S928B',
      sourceBranch: 'SM-S928B-Oneui7',
      buildNumbers: ['S928BXXU4AXXX'],
    },
  ],
};

test('matches a build number exactly and case-insensitively', () => {
  assert.deepEqual(findBuildEntries(catalog, '  s928bxxu5dzdp\n'), [catalog.entries[0]]);
  assert.deepEqual(findBuildEntries(catalog, 'S928BXXU5DZ'), []);
});

test('returns every explicitly catalogued source for a shared build number', () => {
  const shared = { ...catalog, entries: [
    catalog.entries[0],
    { ...catalog.entries[1], buildNumbers: ['S928BXXU5DZDP'] },
  ] };
  assert.deepEqual(findBuildEntries(shared, 'S928BXXU5DZDP'), shared.entries);
});

test('matches release assets only for the exact source branch and AK3 zip', () => {
  assert.equal(isMatchingReleaseAsset('SM-S928B-Oneui8.5-KSUN33760-AnyKernel3.zip', 'SM-S928B-Oneui8.5'), true);
  assert.equal(isMatchingReleaseAsset('SM-S928B-Oneui8.5-test-KSUN-AnyKernel3.zip', 'SM-S928B-Oneui8.5'), true);
  assert.equal(isMatchingReleaseAsset('SM-S928B-Oneui8-KSUN-AnyKernel3.zip', 'SM-S928B-Oneui8.5'), false);
  assert.equal(isMatchingReleaseAsset('SM-S928B-Oneui8.5-KSUN-Image.zip', 'SM-S928B-Oneui8.5'), false);
});

test('matches CI artifact names only for the exact source branch', () => {
  assert.equal(isMatchingCiArtifact('SM-S928B-Oneui8.5-KSUN33760-SUSFS-AnyKernel3', 'SM-S928B-Oneui8.5'), true);
  assert.equal(isMatchingCiArtifact('SM-S928B-Oneui8-KSUN33760-AnyKernel3', 'SM-S928B-Oneui8.5'), false);
});

test('catalog contains the five supplied SM-S928B One UI 8.5 build numbers', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S928BXXS6DZF3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].sourceBranch, 'SM-S928B-Oneui8.5');
  assert.deepEqual(builds[0].buildNumbers, [
    'S928BXXU5DZDP',
    'S928BXXS6DZE1',
    'S928BXXS6DZF2',
    'S928BXXS6DZF3',
    'S928BXXS6DZG1',
  ]);
});

test('maps the supplied SM-S938B build number to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S938BXXUCDZIF');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S938B');
  assert.equal(builds[0].sourceBranch, 'SM-S938B-Oneui9');
  assert.deepEqual(builds[0].buildNumbers, ['S938BXXUCDZIF']);
});

test('maps all five SM-S938B One UI 8.5 build IDs to the matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S938BXXSBCZG3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S938B');
  assert.equal(builds[0].sourceBranch, 'SM-S938B-Oneui8.5');
  assert.deepEqual(builds[0].buildNumbers, [
    'S938BXXU9CZDP',
    'S938BXXS9CZE1',
    'S938BXXUACZF1',
    'S938BXXSACZF2',
    'S938BXXSBCZG3',
  ]);
});

test('maps the SM-S938B Android 15 source row to the One UI 7 matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S938BXXS5AYF6');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S938B');
  assert.equal(builds[0].sourceBranch, 'SM-S938B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'S938BXXU1AYA1',
    'S938BXXU1AYB4',
    'S938BXXS1AYC2',
    'S938BXXS3AYDA',
    'S938BXXS5AYF6',
  ]);
});

test('maps the supplied SM-S936N build number to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S936NKSU1AYA2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S936N');
  assert.equal(builds[0].sourceBranch, 'SM-S936N-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, ['S936NKSU1AYA2']);
});

test('maps the supplied SM-S931B build number to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S931BXXUCDZIF');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S931B');
  assert.equal(builds[0].sourceBranch, 'SM-S931B-Oneui9');
  assert.deepEqual(builds[0].buildNumbers, ['S931BXXUCDZIF']);
});

test('maps the SM-S931B One UI 8.5 source archive build IDs to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S931BXXSBCZG3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S931B');
  assert.equal(builds[0].sourceBranch, 'SM-S931B-Oneui8.5');
  assert.deepEqual(builds[0].buildNumbers, [
    'S931BXXU9CZDP',
    'S931BXXS9CZE1',
    'S931BXXUACZF1',
    'S931BXXSACZF2',
    'S931BXXSBCZG3',
  ]);
});

test('maps the SM-S931B One UI 8 source archive build IDs to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S931BXXS7BYK3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S931B');
  assert.equal(builds[0].sourceBranch, 'SM-S931B-Oneui8');
  assert.deepEqual(builds[0].buildNumbers, [
    'S931BXXU5BYI3',
    'S931BXXS6BYIF',
    'S931BXXS7BYK3',
  ]);
});

test('maps the SM-S931B One UI 7 archive build IDs to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S931BXXS5AYG2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S931B');
  assert.equal(builds[0].sourceBranch, 'SM-S931B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'S931BXXU1AYA1',
    'S931BXXS3AYDA',
    'S931BXXS4AYF1',
    'S931BXXS5AYG2',
  ]);
});

test('maps the A055M IDs in the shared Android 15 source archive to the M matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A055MUBSKDZJ3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A055M');
  assert.equal(builds[0].sourceBranch, 'SM-A055M-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A055MUBUGDZB2',
    'A055MUBSHDZD1',
    'A055MUBSIDZE1',
    'A055MUBSJDZF1',
    'A055MUBSKDZJ3',
  ]);
});

test('maps A055F IDs in the shared Android 15 source archive to the F matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A055FXXSIDZJ3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A055F');
  assert.equal(builds[0].sourceBranch, 'SM-A055F-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A055FXXUEDZB2',
    'A055FXXSFDZD1',
    'A055FXXSGDZE1',
    'A055FXXSGDZE2',
    'A055FXXSHDZF1',
    'A055FXXSIDZJ3',
  ]);
});
