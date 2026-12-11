# Samsung build-number kernel finder

This is a static GitHub Pages app. To publish it, merge the finder into the default branch, then set **Settings → Pages → Deploy from a branch → `main` → `/docs`**. The site uses GitHub’s public REST API; it has no server and stores no credentials.

## Compatibility catalog

Edit [`builds.json`](./builds.json) to add verified mappings. Each entry maps complete, exact Samsung build numbers to one specific `sourceBranch` used by this repository’s kernel matrix. Multiple entries may list the same build number when the same firmware is confirmed compatible with multiple sources; the finder will show all of them and flag the ambiguity.

Do not derive compatibility from model family or One UI version. Different source branches can bootloop even when they share a One UI label. Add a mapping only after compatibility has been established. Build-number comparison is case-insensitive and ignores surrounding whitespace, but otherwise exact.

The finder prefers the newest stable release containing an AK3 ZIP for the mapped source. If there is no stable release for it, it tries the newest pre-release; if no release package exists, it searches recent successful GitHub Actions runs for a matching artifact. GitHub requires sign-in to download Actions artifacts, so CI results open the run page rather than attempting an unauthenticated artifact download. Release assets are direct download links.

## Local checks

Run the matching logic tests with Node.js:

```sh
node --test tests/build-finder.test.mjs
```
