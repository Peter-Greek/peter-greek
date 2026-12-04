# Profile graphics

The profile README is the portfolio. `scripts/render.mjs` defines the vector artwork. Both GitHub theme variants use black (`#101010`) panels, pottery-orange (`#cd6539`) artwork, and warm ivory/neutral text for contrast. `scripts/border.mjs` draws the continuous meander frames. No external images, fonts, badges, or image-generation services are needed.

The personal logo places a regular P beside a square-corner meander G. Its heavier inner stem and broad upper hook follow the user's edited reference; the black P is slightly heavier than the terracotta variant. `scripts/logo.mjs` is the editable source used by both header layouts. `brand/pg-dark.svg` is terracotta for dark backgrounds; `brand/pg-light.svg` is black for orange or light backgrounds. Both are transparent standalone vectors. The header retains the approved layout and top/bottom border geometry, in the dark palette. Other cards use a compact version of the same frame. Activity heatmaps use four visible clay shades based on nonzero-count quartiles; zero-count cells stay dark. Language charts use contrasting clay and ivory tones.

## Refresh

The `Refresh profile graphics` GitHub Actions workflow runs every six hours and can be dispatched manually. It uses the repository's built-in `GITHUB_TOKEN` to query GitHub, tests the statistics logic, and commits the generated SVGs and public data. It needs `contents: write`; no personal token or SSH key is stored in the repository.

For local changes, use Node 22 or newer:

```powershell
npm test
npm run render # reproduce artwork using the saved data, without network access
# For a fresh query, provide GH_TOKEN or GITHUB_TOKEN in your environment:
npm run build
```

Contribution metrics cover exactly 365 calendar dates ending on the current date in America/New_York. Counts and date buckets come from GitHub's contribution calendar; this is not a count of all commits. A streak may end yesterday while today is still in progress. The longest streak is limited to the displayed period. Anonymous private contribution counts may be included according to the account's GitHub visibility settings, but private repository names and contents are never queried or saved.

The language graphic sums GitHub Linguist code sizes across public, owned, non-fork repositories. It excludes private projects and organization repositories, and does not represent time spent or a ranking of professional skills.

## BCGN hosting

Only the statistics images in the README use BCGN URLs. The header and project art use checked-in repository files. Saved activity and language images are also linked underneath the live cards.

The production host runs `deploy/mirror.mjs` every 30 minutes and at startup through the Windows task **BCGN GitHub Profile Mirror**. Installed script: `C:\Users\admin\bin\github-profile\mirror.mjs`. State: `C:\Users\admin\bin\github-profile\mirror-state.json`. Destination: `C:\Users\admin\Desktop\servers\web\en\Public\img\github-profile`. The existing Express static route serves `/img/github-profile/*.svg`; no new service or panel restart is needed.

The mirror reads public files from a single immutable Git commit, verifies the complete allowlisted manifest and SHA-256 hashes, and rejects active/external SVG content. Network or validation failures keep the existing graphics. Each validated image is replaced by a file rename. The task requires no GitHub credentials or SSH key. It does not execute scripts from the public repository.

The mirror checks every image, so accidental deletion of a hosted asset is repaired on its next successful run. README image URLs contain an artwork hash, plus the generation timestamp for charts, to refresh GitHub's image proxy cache after design or data changes. BCGN sends a one-day image cache lifetime, so an existing visitor may see a recent snapshot until its cache revalidates.

Check the Windows task's `LastTaskResult` and the mirror state file. A `lastFailure` newer than `lastSuccess` needs investigation. GitHub's workflow run history records generation failures. Initial artwork was rasterized and inspected in both themes; live delivery is checked separately through BCGN and GitHub's image proxy.

To stop the mirror, disable the named Windows task. To revert the design, revert the profile repository's design commit and point the README at the desired snapshots. This does not require a panel deployment.
