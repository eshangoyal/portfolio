#!/bin/zsh
# Publish the site to Cloudflare Pages (https://eshangoyal.pages.dev)
# Copies only the website files into a temp folder, then uploads that.
set -e
cd "$(dirname "$0")"
OUT=$(mktemp -d)
rsync -a --exclude ".DS_Store" --exclude "deploy.sh" --exclude ".claude" --exclude "wrangler.*" --exclude ".wrangler" --exclude ".git" --exclude ".gitignore" --exclude "README.md" --exclude "LICENSE" ./ "$OUT/"
# cache-bust: unique version on css/js links each deploy (Cloudflare keeps js/css 4h in browsers)
V=$(date +%Y%m%d%H%M%S)
sed -i '' "s/__V__/$V/g" "$OUT/index.html"
npx --yes wrangler@4 pages deploy "$OUT" --project-name eshangoyal --branch main --commit-dirty=true
rm -rf "$OUT"
