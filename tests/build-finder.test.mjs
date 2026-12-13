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
    'S928BXXS6DZH2',
  ]);
});

test('maps all S928-family One UI 9 builds to the confirmed shared matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S928QOPU1EZK4');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S928B');
  assert.equal(builds[0].sourceBranch, 'SM-S928B-Oneui9');
  assert.deepEqual(builds[0].buildNumbers, [
    'S928BXXUCDZIF',
    'S928BXXU6EZIF',
    'S9280ZHU6EZIF',
    'S928NKSU6EZIF',
    'S928U1UEU6EZIF',
    'S928USQU6EZIF',
    'S928WVLU6EZIF',
    'SC52EOMU1EZIF',
    'SCG26KDU1EZIF',
    'S928QOPU1EZK2',
    'S928BXXS6EZJ1',
    'S9280ZHS6EZJ1',
    'S928NKSS6EZJ1',
    'S928U1UES6EZJ1',
    'S928USQS6EZJ1',
    'S928BXXU6EZJB',
    'S928NKSU6EZJB',
    'SC52EOMU1EZJC',
    'S9280ZHU6EZJD',
    'S928U1UEU6EZJD',
    'S928USQU6EZJD',
    'S928QOPU1EZK4',
    'S928BXXS6EZK1',
    'S9280ZHS6EZK1',
    'S928NKSS6EZK1',
    'S928USQS6EZK1',
  ]);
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

test('maps the supplied A566-series firmware and archive IDs to SM-A566B-Oneui7', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A566BXXS6AYGH');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A566B');
  assert.equal(builds[0].sourceBranch, 'SM-A566B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A566BXXU1AYB7',
    'A566EXXU1AYB7',
    'A5660ZHU1AYB7',
    'A566BXXS2AYD3',
    'A5660ZHS2AYD3',
    'A566EXXS2AYD3',
    'A566EXXS2AYD4',
    'A566BXXU3AYDK',
    'A5660ZHU3AYDK',
    'A566EXXU3AYDK',
    'A566BXXU3AYE2',
    'A5660ZHS4AYE3',
    'A566BXXS4AYE5',
    'A566EXXS4AYE5',
    'A566BXXS4AYE6',
    'A566EXXS4AYE6',
    'A566BXXU4AYE7',
    'A566BXXU4AYF2',
    'A566BXXS5AYFA',
    'A5660ZHS5AYFA',
    'A566EXXS5AYFA',
    'A566BXXS5AYFB',
    'A566EXXS5AYFB',
    'A566BXXS5AYFC',
    'A566BXXS5AYFD',
    'A566BXXS6AYGE',
    'A5660ZHS6AYGE',
    'A566EXXS6AYGE',
    'A566BXXS6AYGF',
    'A566EXXS6AYGF',
    'A566BXXS6AYGG',
    'A566BXXS6AYGH',
  ]);
});

test('maps the A146P, U1, U, and W shared-source builds to the MediaTek matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A146PXXSKEZI2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A146P');
  assert.equal(builds[0].sourceBranch, 'SM-A146P-Oneui7-Mediatek');
  assert.deepEqual(builds[0].buildNumbers, [
    'A146U1UEUJEZD1',
    'A146PXXUHEZB1',
    'A146PZHUFEZB1',
    'A146PXXUHEZB3',
    'A146U1UEUJEZC1',
    'A146USQUHEZC1',
    'A146WVLUFEZC1',
    'A146U1UESKEZF1',
    'A146PXXSIEZE1',
    'A146PZHSGEZE1',
    'A146PXXSIEZE2',
    'A146USQSIEZE5',
    'A146WVLSGEZE5',
    'A146U1UESKEZE6',
    'A146U1UESLEZH3',
    'A146PXXSIEZF3',
    'A146USQSJEZH3',
    'A146WVLSHEZH3',
    'A146U1UESLEZH5',
    'A146PXXSKEZI2',
  ]);
});

test('maps SM-S928B One UI 8 source builds to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S928BXXS5CZB2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S928B');
  assert.equal(builds[0].sourceBranch, 'SM-S928B-Oneui8');
  assert.deepEqual(builds[0].buildNumbers, [
    'S928BXXU4CYI7',
    'S928BXXS4CYJ1',
    'S928BXXS4CYJ7',
    'S928BXXS4CYK2',
    'S928BXXS4CYK8',
    'S928BXXS4CZA1',
    'S928BXXS5CZB2',
  ]);
});

test('maps SM-S928B One UI 7 source archive builds to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S928BXXS4BYH2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S928B');
  assert.equal(builds[0].sourceBranch, 'SM-S928B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'S928BXXU4BYCG',
    'S928BXXU4BYD9',
    'S928BXXS4BYE3',
    'S928BXXU4BYE7',
    'S928BXXS4BYEC',
    'S928BXXS4BYG2',
    'S928BXXS4BYH2',
  ]);
});

test('maps the SM-A366B One UI 7 builds from source filenames to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A366BXXU2AYE3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A366B');
  assert.equal(builds[0].sourceBranch, 'SM-A366B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A366BXXU1AYB9',
    'A366BXXU2AYE3',
  ]);
});

test('maps SM-S928B One UI 6.1 source archive builds to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S928BXXS4AYB6');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S928B');
  assert.equal(builds[0].sourceBranch, 'SM-S928B-Oneui6.1');
  assert.deepEqual(builds[0].buildNumbers, [
    'S928BXXU4AXK4',
    'S928BXXS4AXKA',
    'S928BXXS4AYA1',
    'S928BXXU4AYA5',
    'S928BXXS4AYB6',
  ]);
});

test('maps only A556B-prefixed builds to the SM-A556B One UI 7 matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A556BXXS9BYF3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A556B');
  assert.equal(builds[0].sourceBranch, 'SM-A556B-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A556BXXU7BYDB',
    'A556BXXS8BYE1',
    'A556BXXS9BYF3',
  ]);
});

test('maps A556E-prefixed builds to the SM-A556E One UI 7 matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'A556EXXS9BYG3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-A556E');
  assert.equal(builds[0].sourceBranch, 'SM-A556E-Oneui7');
  assert.deepEqual(builds[0].buildNumbers, [
    'A556EXXU7BYDB',
    'A556EXXS8BYE1',
    'A556EXXU8BYF3',
    'A556EXXU8BYG2',
    'A556EXXS9BYF3',
    'A556EXXS9BYG1',
    'A556EXXS9BYG3',
  ]);
});

test('maps shared S926B and S926N builds to SM-S926B-Oneui9', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S926NKSSJEZK1');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S926B');
  assert.equal(builds[0].sourceBranch, 'SM-S926B-Oneui9');
  assert.deepEqual(builds[0].buildNumbers, [
    'S926BXXUHEZIF',
    'S926NKSUHEZIF',
    'S926BXXSIEZJ1',
    'S926NKSSIEZJ1',
    'S926BXXUIEZJB',
    'S926NKSUIEZJB',
    'S926BXXSJEZK1',
    'S926NKSSJEZK1',
  ]);
});

test('maps SM-S926B One UI 8.5 build IDs to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S926BXXSHDZH3');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S926B');
  assert.equal(builds[0].sourceBranch, 'SM-S926B-Oneui8.5');
  assert.deepEqual(builds[0].buildNumbers, [
    'S926BXXUEDZDR',
    'S926BXXSFDZE1',
    'S926BXXSFDZF2',
    'S926BXXSFDZF3',
    'S926BXXSGDZG1',
    'S926BXXSHDZH3',
  ]);
});

test('maps S926B One UI 8 source archive build IDs to its matrix branch', async () => {
  const { readFile } = await import('node:fs/promises');
  const { fileURLToPath } = await import('node:url');
  const catalogPath = fileURLToPath(new URL('../docs/builds.json', import.meta.url));
  const actualCatalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  const builds = findBuildEntries(actualCatalog, 'S926BXXSDCZB2');

  assert.equal(builds.length, 1);
  assert.equal(builds[0].model, 'SM-S926B');
  assert.equal(builds[0].sourceBranch, 'SM-S926B-Oneui8');
  assert.deepEqual(builds[0].buildNumbers, [
    'S926BXXU9CYI5',
    'S926BXXSACYJ1',
    'S926BXXSACYJ7',
    'S926BXXSBCYK2',
    'S926BXXSBCYK8',
    'S926BXXSCCZA1',
    'S926BXXSDCZB2',
    'S926BXXUDCZC2',
    'S926BXXSECZD1',
  ]);
});
