#!/bin/sh
# Rebuild and deploy the concept gallery to the Git-disconnected Vercel project elf-riogrande-concepts.
set -e
cd "$(dirname "$0")"
vercel build --yes --prod --scope rolln
rm -f .env.local
vercel deploy --prebuilt --prod --scope rolln
rm -f .vercel/.env.*.local
