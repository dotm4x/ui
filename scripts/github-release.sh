#!/usr/bin/env bash
# Tags the published commit of main and creates its GitHub release from the CHANGELOG. The publish
# workflow runs it; it can also run by hand. RELEASE_COMMIT picks a commit other than main's last.
set -euo pipefail
cd "$(dirname "$0")/.."

git fetch -q origin main
commit="$(git rev-parse "${RELEASE_COMMIT:-origin/main}")"
version="$(git show "${commit}:packages/ui/package.json" |
  node -p "JSON.parse(require('fs').readFileSync(0)).version")"

if gh release view "v${version}" > /dev/null 2>&1; then
  echo "v${version} already has a release."
  exit 0
fi

# npm takes a while to serve what was just published. Nothing it does not serve gets a release.
for _ in $(seq 60); do
  [[ -n "$(npm view "@dotm4x/ui@${version}" version --prefer-online 2> /dev/null)" ]] && break
  sleep 20
done
npm view "@dotm4x/ui@${version}" version --prefer-online > /dev/null

notes="$(git show "${commit}:packages/ui/CHANGELOG.md" |
  awk -v heading="## ${version}" '$0 == heading { found = 1; next } /^## / { found = 0 } found')"
prerelease=false
[[ "${version}" == *-* ]] && prerelease=true

gh release create "v${version}" --target "${commit}" --title "v${version}" \
  --notes "${notes}" --prerelease="${prerelease}"
