# Local Image Library

All production-facing images now use local assets in `public/images` to avoid broken remote links.

## Folders

- `brand/` - social/default brand assets
- `sections/` - hero, membership, contact section visuals
- `services/` - one visual per service slug
- `blog/` - one visual per blog article slug
- `concerns/` - one visual per concern page slug
- `team/` - provider card visuals
- `gallery/before/` and `gallery/after/` - paired before/after gallery visuals

## How to Replace with Real Photography

1. Keep the same file names/slugs where possible.
2. Swap each JPG with your licensed JPG/WEBP/PNG asset (or keep filenames and overwrite).
3. Preserve aspect ratios used by the UI:
   - hero/section: ~16:10
   - cards/blog: ~3:2
   - team: ~1:1
   - gallery: ~1:1
4. Re-run `npm run build` after replacements.
