
const API_BASE = 'https://api.github.com/repos/WildKernels/Samsung_KernelSU_SUSFS';
const MAX_CI_RUNS_TO_CHECK = 8;

// Normalize user input
export function normalizeBuildNumber(value) {
  return String(value ?? '').trim().toUpperCase();
}

export function normalizeModel(value) {
  return String(value ?? '').trim().toUpperCase();
}

// Find exact firmware build matches
export function findBuildEntries(catalog, value) {
  const buildNumber = normalizeBuildNumber(value);

  if (!buildNumber || !Array.isArray(catalog?.entries)) return [];

  return catalog.entries.filter((entry) =>
    Array.isArray(entry.buildNumbers) &&
    entry.buildNumbers.some(
      (candidate) => normalizeBuildNumber(candidate) === buildNumber
    )
  );
}

// Find all entries belonging to a Samsung model
export function findModelEntries(catalog, value) {
  const model = normalizeModel(value);

  if (!model || !Array.isArray(catalog?.entries)) return [];

  return catalog.entries.filter(
    (entry) => normalizeModel(entry.model) === model
  );
}

// Get unique supported models from catalog
export function getAvailableModels(catalog) {
  if (!Array.isArray(catalog?.entries)) return [];

  const models = new Map();

  for (const entry of catalog.entries) {
    if (typeof entry.model !== 'string' || !entry.model.trim()) continue;

    const model = entry.model.trim();
    const key = normalizeModel(model);

    if (!models.has(key)) {
      models.set(key, model);
    }
  }

  return [...models.values()].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  );
}

// Match GitHub release assets
export function isMatchingReleaseAsset(name, sourceBranch) {
  return typeof name === 'string' &&
    name.startsWith(`${sourceBranch}-`) &&
    name.endsWith('-AnyKernel3.zip');
}

// Match GitHub CI artifacts
export function isMatchingCiArtifact(name, sourceBranch) {
  return typeof name === 'string' &&
    name.startsWith(`${sourceBranch}-`) &&
    name.endsWith('-AnyKernel3');
}

// Fetch JSON from GitHub
async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  });

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error(
        'GitHub API rate limit reached. Wait a minute and try again.'
      );
    }

    throw new Error(
      `GitHub returned ${response.status}. Please try again later.`
    );
  }

  return response.json();
}

// Find matching releases
function getReleaseCandidates(releases, sourceBranch) {
  const matching = releases
    .filter((release) => !release.draft)
    .map((release) => ({
      release,
      assets: (release.assets ?? []).filter((asset) =>
        isMatchingReleaseAsset(asset.name, sourceBranch)
      ),
    }))
    .filter(({ assets }) => assets.length > 0);

  const stable = matching.filter(({ release }) => !release.prerelease);
  const prerelease = matching.filter(({ release }) => release.prerelease);

  const byDateNewestFirst = (left, right) =>
    new Date(right.release.published_at ?? right.release.created_at) -
    new Date(left.release.published_at ?? left.release.created_at);

  // Prefer stable releases, falling back to pre-releases
  const preferred = stable.length ? stable : prerelease;

  return preferred.sort(byDateNewestFirst);
}

// Search recent successful CI runs
async function findCiArtifact(sourceBranch) {
  const runData = await fetchJson(
    `${API_BASE}/actions/runs?status=success&per_page=30`
  );

  const runs = (runData.workflow_runs ?? []).filter(
    (run) => run.conclusion === 'success'
  );

  for (const run of runs.slice(0, MAX_CI_RUNS_TO_CHECK)) {
    const data = await fetchJson(
      `${API_BASE}/actions/runs/${run.id}/artifacts?per_page=100`
    );

    const artifact = (data.artifacts ?? []).find(
      (item) =>
        !item.expired &&
        isMatchingCiArtifact(item.name, sourceBranch)
    );

    if (artifact) return { artifact, run };
  }

  return null;
}

// Shared lookup logic for both search methods
async function lookupEntries(entries) {
  if (!entries.length) return [];

  const releases = await fetchJson(
    `${API_BASE}/releases?per_page=100`
  );

  const matches = [];
  const ciCache = new Map();

  for (const entry of entries) {
    const releaseChoices = getReleaseCandidates(
      releases,
      entry.sourceBranch
    );

    const latestRelease = releaseChoices[0] ?? null;

    let ci = null;

    if (!latestRelease) {
      if (!ciCache.has(entry.sourceBranch)) {
        ciCache.set(
          entry.sourceBranch,
          findCiArtifact(entry.sourceBranch)
        );
      }

      ci = await ciCache.get(entry.sourceBranch);
    }

    matches.push({
      entry,
      release: latestRelease,
      ci,
    });
  }

  return matches;
}

// Exact firmware build lookup
export async function lookupBuild(value, catalog) {
  const buildNumber = normalizeBuildNumber(value);
  const entries = findBuildEntries(catalog, buildNumber);

  const matches = await lookupEntries(entries);

  return {
    buildNumber,
    entries,
    matches,
  };
}

// Browse all One UI versions for a model
export async function lookupModel(value, catalog) {
  const model = normalizeModel(value);
  const entries = findModelEntries(catalog, model);

  const matches = await lookupEntries(entries);

  return {
    model,
    entries,
    matches,
  };
}

// Escape HTML before inserting catalog/API values
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

// Populate the model dropdown
function populateModelOptions(select, catalog) {
  const models = getAvailableModels(catalog);

  select.innerHTML = '';

  if (!models.length) {
    select.add(new Option('No models available', ''));
    select.disabled = true;
    return;
  }

  select.add(new Option('Select your device...', ''));

  for (const model of models) {
    select.add(new Option(model, model));
  }

  select.disabled = false;
}

// Render lookup results
function renderResults(container, result, type = 'build') {
  if (!result.entries.length) {
    const message = type === 'model'
      ? 'No catalog entries found for this model.'
      : 'That build number is not in the compatibility catalog yet. Don’t flash a kernel based on a guessed One UI version or model family.';

    container.innerHTML = `
      <div class="notice notice-warning">
        <strong>${type === 'model' ? 'No model entries found.' : 'No exact match found.'}</strong>
        <br>${message}
      </div>
    `;

    return;
  }

  const sections = result.matches.map(({ entry, release, ci }) => {
    const source = escapeHtml(entry.sourceBranch);
    const model = escapeHtml(entry.model);
    const label = escapeHtml(entry.oneUi ?? entry.sourceBranch);

    const notes = entry.notes
      ? `<p class="notes">${escapeHtml(entry.notes)}</p>`
      : '';

    // Stable or pre-release available
    if (release) {
      const assets = release.assets.map((asset) => `
        <li>
          <a
            class="download-link"
            href="${escapeHtml(asset.browser_download_url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>${escapeHtml(asset.name)}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </li>
      `).join('');

      const tag = escapeHtml(release.release.tag_name);

      const title = release.release.prerelease
        ? `Pre-release ${tag}`
        : `Release ${tag}`;

      return `
        <section class="match-card">
          <div class="match-heading">
            <div>
              <span class="model">${model}</span>
              <h2>${label}</h2>
            </div>
            <span class="badge">${title}</span>
          </div>

          <p class="source">
            Kernel source: <code>${source}</code>
          </p>

          ${notes}

          <ul class="download-list">${assets}</ul>

          <p class="small">
            These ZIPs are attached to the newest
            ${release.release.prerelease ? 'pre-release' : 'stable release'}
            containing this exact source branch.
          </p>
        </section>
      `;
    }

    // CI artifact available
    if (ci) {
      return `
        <section class="match-card">
          <div class="match-heading">
            <div>
              <span class="model">${model}</span>
              <h2>${label}</h2>
            </div>
            <span class="badge badge-ci">CI build</span>
          </div>

          <p class="source">
            Kernel source: <code>${source}</code>
          </p>

          ${notes}

          <p>
            No release ZIP was found for this source.
            A successful CI artifact is available:
          </p>

          <p>
            <a
              class="button button-secondary"
              href="https://github.com/WildKernels/Samsung_KernelSU_SUSFS/actions/runs/${encodeURIComponent(ci.run.id)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open CI run &amp; download artifact
            </a>
          </p>

          <p class="small">
            GitHub may require you to sign in to download workflow artifacts.
            Select the artifact named
            <code>${source}-…-AnyKernel3</code>.
          </p>
        </section>
      `;
    }

    // No current download
    return `
      <section class="match-card">
        <div class="match-heading">
          <div>
            <span class="model">${model}</span>
            <h2>${label}</h2>
          </div>

          <span class="badge badge-missing">No current download</span>
        </div>

        <p class="source">
          Kernel source: <code>${source}</code>
        </p>

        ${notes}

        <p>
          No matching release ZIP or recent successful CI artifact was found.
          The source is catalogued, but there is no current download.
        </p>
      </section>
    `;
  }).join('');

  // Multiple matches are expected when browsing a model.
  const ambiguityNotice =
    type === 'build' && result.matches.length > 1
      ? `
        <div class="notice notice-warning">
          <strong>This build number maps to multiple kernel sources.</strong>
          Check the listed model/source details carefully before downloading.
        </div>
      `
      : '';

  container.innerHTML = `${ambiguityNotice}${sections}`;
}

// Initialize the finder
async function startFinder() {
  const form = document.querySelector('#finder-form');
  const input = document.querySelector('#build-number');
  const submit = document.querySelector('#find-button');

  const modelForm = document.querySelector('#model-form');
  const modelSelect = document.querySelector('#model-number');
  const modelButton = document.querySelector('#model-button');

  const results = document.querySelector('#results');

  // Load catalog once and reuse it for both lookup methods
  const catalogPromise = fetch('./builds.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          'Could not load the build compatibility catalog.'
        );
      }

      return response.json();
    });

  // Load available models into dropdown
  catalogPromise
    .then((catalog) => {
      populateModelOptions(modelSelect, catalog);
    })
    .catch(() => {
      modelSelect.innerHTML =
        '<option value="">Could not load models</option>';
      modelSelect.disabled = true;
    });

  // Firmware build number search
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const buildNumber = normalizeBuildNumber(input.value);

    if (!/^[A-Z0-9]+$/.test(buildNumber)) {
      results.innerHTML = `
        <div class="notice notice-warning">
          Enter a Samsung build number using letters and numbers only.
        </div>
      `;

      input.focus();
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Checking...';

    results.innerHTML = `
      <div class="loading" role="status">
        Checking the compatibility catalog and available downloads...
      </div>
    `;

    try {
      const catalog = await catalogPromise;
      const result = await lookupBuild(buildNumber, catalog);

      renderResults(results, result, 'build');
    } catch (error) {
      results.innerHTML = `
        <div class="notice notice-error">
          <strong>Lookup failed.</strong>
          <br>${escapeHtml(error.message)}
        </div>
      `;
    } finally {
      submit.disabled = false;
      submit.textContent = 'Find compatible kernel';
    }
  });

  // Samsung model browsing
  modelForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const model = normalizeModel(modelSelect.value);

    if (!model) {
      results.innerHTML = `
        <div class="notice notice-warning">
          Select a Samsung model first.
        </div>
      `;

      modelSelect.focus();
      return;
    }

    modelButton.disabled = true;
    modelButton.textContent = 'Loading...';

    results.innerHTML = `
      <div class="loading" role="status">
        Finding supported One UI versions and available kernel downloads...
      </div>
    `;

    try {
      const catalog = await catalogPromise;
      const result = await lookupModel(model, catalog);

      renderResults(results, result, 'model');
    } catch (error) {
      results.innerHTML = `
        <div class="notice notice-error">
          <strong>Lookup failed.</strong>
          <br>${escapeHtml(error.message)}
        </div>
      `;
    } finally {
      modelButton.disabled = false;
      modelButton.textContent = 'Browse model';
    }
  });
}

if (typeof document !== 'undefined') {
  startFinder();
}
