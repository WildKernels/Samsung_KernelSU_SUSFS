const API_BASE = 'https://api.github.com/repos/WildKernels/Samsung_KernelSU_SUSFS';
const MAX_CI_RUNS_TO_CHECK = 8;

export function normalizeBuildNumber(value) {
  return String(value ?? '').trim().toUpperCase();
}

export function findBuildEntries(catalog, value) {
  const buildNumber = normalizeBuildNumber(value);
  if (!buildNumber || !Array.isArray(catalog?.entries)) return [];
  return catalog.entries.filter((entry) =>
    Array.isArray(entry.buildNumbers) &&
    entry.buildNumbers.some((candidate) => normalizeBuildNumber(candidate) === buildNumber),
  );
}

export function isMatchingReleaseAsset(name, sourceBranch) {
  return typeof name === 'string' &&
    name.startsWith(`${sourceBranch}-`) &&
    name.endsWith('-AnyKernel3.zip');
}

export function isMatchingCiArtifact(name, sourceBranch) {
  return typeof name === 'string' &&
    name.startsWith(`${sourceBranch}-`) &&
    name.endsWith('-AnyKernel3');
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub API rate limit reached. Wait a minute and try again.');
    }
    throw new Error(`GitHub returned ${response.status}. Please try again later.`);
  }
  return response.json();
}

function getReleaseCandidates(releases, sourceBranch) {
  const matching = releases
    .filter((release) => !release.draft)
    .map((release) => ({
      release,
      assets: (release.assets ?? []).filter((asset) =>
        isMatchingReleaseAsset(asset.name, sourceBranch),
      ),
    }))
    .filter(({ assets }) => assets.length > 0);

  const stable = matching.filter(({ release }) => !release.prerelease);
  const prerelease = matching.filter(({ release }) => release.prerelease);
  const byDateNewestFirst = (left, right) =>
    new Date(right.release.published_at ?? right.release.created_at) -
    new Date(left.release.published_at ?? left.release.created_at);

  // Prefer the newest stable release. Fall back to a pre-release if this
  // source has not yet been included in a stable release.
  const preferred = stable.length ? stable : prerelease;
  return preferred.sort(byDateNewestFirst);
}

async function findCiArtifact(sourceBranch) {
  const runData = await fetchJson(`${API_BASE}/actions/runs?status=success&per_page=30`);
  const runs = (runData.workflow_runs ?? []).filter((run) => run.conclusion === 'success');

  for (const run of runs.slice(0, MAX_CI_RUNS_TO_CHECK)) {
    const data = await fetchJson(`${API_BASE}/actions/runs/${run.id}/artifacts?per_page=100`);
    const artifact = (data.artifacts ?? []).find((item) =>
      !item.expired && isMatchingCiArtifact(item.name, sourceBranch),
    );
    if (artifact) return { artifact, run };
  }
  return null;
}

export async function lookupBuild(value, catalog) {
  const buildNumber = normalizeBuildNumber(value);
  const entries = findBuildEntries(catalog, buildNumber);
  if (!entries.length) return { buildNumber, entries: [], matches: [] };

  const releases = await fetchJson(`${API_BASE}/releases?per_page=100`);
  const matches = [];

  for (const entry of entries) {
    const releaseChoices = getReleaseCandidates(releases, entry.sourceBranch);
    const latestRelease = releaseChoices[0];
    const ci = latestRelease ? null : await findCiArtifact(entry.sourceBranch);
    matches.push({ entry, release: latestRelease ?? null, ci });
  }

  return { buildNumber, entries, matches };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function renderResults(container, result) {
  if (!result.entries.length) {
    container.innerHTML = '<div class="notice notice-warning"><strong>No exact match found.</strong><br>That build number is not in the compatibility catalog yet. Don’t flash a kernel based on a guessed One UI version or model family.</div>';
    return;
  }

  const sections = result.matches.map(({ entry, release, ci }) => {
    const source = escapeHtml(entry.sourceBranch);
    const model = escapeHtml(entry.model);
    const label = escapeHtml(entry.oneUi ?? entry.sourceBranch);
    const notes = entry.notes ? `<p class="notes">${escapeHtml(entry.notes)}</p>` : '';

    if (release) {
      const assets = release.assets.map((asset) =>
        `<li><a class="download-link" href="${escapeHtml(asset.browser_download_url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(asset.name)}</span><span aria-hidden="true">↓</span></a></li>`,
      ).join('');
      const tag = escapeHtml(release.release.tag_name);
      const title = release.release.prerelease ? `Pre-release ${tag}` : `Release ${tag}`;
      return `<section class="match-card"><div class="match-heading"><div><span class="model">${model}</span><h2>${label}</h2></div><span class="badge">${escapeHtml(title)}</span></div><p class="source">Kernel source: <code>${source}</code></p>${notes}<ul class="download-list">${assets}</ul><p class="small">These ZIPs are attached to the newest ${release.release.prerelease ? 'pre-release' : 'stable release'} containing this exact source branch.</p></section>`;
    }

    if (ci) {
      return `<section class="match-card"><div class="match-heading"><div><span class="model">${model}</span><h2>${label}</h2></div><span class="badge badge-ci">CI build</span></div><p class="source">Kernel source: <code>${source}</code></p>${notes}<p>No release ZIP was found for this source. A successful CI artifact is available:</p><p><a class="button button-secondary" href="https://github.com/WildKernels/Samsung_KernelSU_SUSFS/actions/runs/${encodeURIComponent(ci.run.id)}" target="_blank" rel="noopener noreferrer">Open CI run &amp; download artifact</a></p><p class="small">GitHub may require you to sign in to download workflow artifacts. Select the artifact named <code>${source}-…-AnyKernel3</code>.</p></section>`;
    }

    return `<section class="match-card"><div class="match-heading"><div><span class="model">${model}</span><h2>${label}</h2></div><span class="badge badge-missing">No current download</span></div><p class="source">Kernel source: <code>${source}</code></p>${notes}<p>No matching release ZIP or recent successful CI artifact was found. The build is catalogued, but there is no current download.</p></section>`;
  }).join('');

  const ambiguityNotice = result.matches.length > 1
    ? '<div class="notice notice-warning"><strong>This build number maps to multiple kernel sources.</strong> Check the listed model/source details carefully before downloading.</div>'
    : '';
  container.innerHTML = `${ambiguityNotice}${sections}`;
}

async function startFinder() {
  const form = document.querySelector('#finder-form');
  const input = document.querySelector('#build-number');
  const submit = document.querySelector('#find-button');
  const results = document.querySelector('#results');
  const catalogPromise = fetch('./builds.json').then((response) => {
    if (!response.ok) throw new Error('Could not load the build compatibility catalog.');
    return response.json();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const buildNumber = normalizeBuildNumber(input.value);
    if (!/^[A-Z0-9]+$/.test(buildNumber)) {
      results.innerHTML = '<div class="notice notice-warning">Enter a Samsung build number using letters and numbers only.</div>';
      input.focus();
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Checking…';
    results.innerHTML = '<div class="loading" role="status">Checking the compatibility catalog and available downloads…</div>';
    try {
      const catalog = await catalogPromise;
      const result = await lookupBuild(buildNumber, catalog);
      renderResults(results, result);
    } catch (error) {
      results.innerHTML = `<div class="notice notice-error"><strong>Lookup failed.</strong><br>${escapeHtml(error.message)}</div>`;
    } finally {
      submit.disabled = false;
      submit.textContent = 'Find compatible kernel';
    }
  });
}

if (typeof document !== 'undefined') startFinder();
