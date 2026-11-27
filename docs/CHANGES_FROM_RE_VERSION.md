# Changes from the RE version

This repo is the **neutral-brand variant** of the Royal Enfield demo. It's the same store, assistant, tools and agent design, with three changes:

1. **Name**: "Northline Moto Gear", with the assistant renamed "Ask Northline". There's no Royal Enfield logo or name in the UI.
2. **Colours**: blue replaces every red. Black and white are unchanged.
3. **Photos**: real free-licence photos (Unsplash) replace the placeholder artwork, for products and page images.

The first commit in this repo ("Baseline") is an exact copy of the RE version. To see every changed line:
```bash
git diff <baseline-commit> HEAD --stat
git diff <baseline-commit> HEAD -- web/app/globals.css
```

---

## 1. Files changed, and why

### Name and logo
| File | Change |
|---|---|
| `web/lib/brand.ts` | **New.** One place for the store name, assistant name, titles, photo credit line, and the page photo URLs (hero, banners, category tiles). **To rename the store, edit only this file.** |
| `web/components/shop/bits.tsx` | `Logo` is now a text wordmark ("NORTHLINE" + a mountain-line mark, `BrandMark`) built from `brand.ts`. It no longer uses the RE logo image files. |
| `web/app/layout.tsx` | Page title and description come from `brand.ts`. |
| `web/app/checkout/page.tsx`, `web/app/wishlist/page.tsx` | Tab titles use the brand name. |
| `web/components/layout/Header.tsx` | "Ask RE" became `BRAND.assistantName`. Mega-menu tiles use photos. |
| `web/components/shop/ShopView.tsx` | "Ask RE" button text became `BRAND.assistantName`. |
| `web/components/assistant/Assistant.tsx` | Chat header and welcome banner use `BrandMark` and the brand name instead of the RE logo. Banner uses a photo. |
| `web/lib/assistant/prompts.ts` | Assistant name and system prompt use `brand.ts`. |
| `web/app/icon.svg` | Browser tab icon: blue mountain-line mark instead of the red "RE". |
| `web/components/layout/Footer.tsx` | Photo credit line instead of "placeholder artwork". |
| `agent/playbook.md`, `agent/README.md` | Playbook named "Northline Gear Guide". The goal says "Northline Moto Gear". |
| `BRAND_ASSETS/` | The RE logo files are not in this repo. |

### Colours (one file)
| File | Change |
|---|---|
| `web/app/globals.css` | Only the colour tokens changed. **To change the theme again, edit only this file.** The token names (`re-red`, `sale-red`, `gold`) are kept so no component had to change; the values are now blue. |

| Token | RE version | This version |
|---|---|---|
| `--color-re-red` (accent: links, badges, send button, outlines) | `#da281c` red | `#1f5fd6` blue |
| `--color-sale-red` (Sale badge, "Only N left", sale prices in chat) | `#d0241a` red | `#1f5fd6` blue |
| `--color-gold` (accent text on dark backgrounds, "Demo" label) | `#e3a21a` gold | `#7fb2ff` light blue |
| `--color-panel-active` (selected mega-menu row) | `#4a4233` olive-brown | `#1a2b4a` navy |
| `--color-cream` (your chat bubbles) | `#f5f1e6` cream | `#eaf1fd` pale blue |
| `--destructive` | red | blue |
| `.on-dark .link-red` (new rule) | n/a | Links on dark panels use the light blue, for readable contrast |

Black (`#000`, `#1c1c1c`, `#2b2b2b`, `#3a3a3a`) and white are unchanged.

### Photos
| File | Change |
|---|---|
| `data/photos.json` | **New.** 53 Unsplash photos (id + photographer), the two photos used by each of the 75 products, and the page photos. **To change a photo, edit this file and rerun `python scripts/seed_catalog.py`.** |
| `data/PHOTO_CREDITS.md` | **New, generated.** Photographer credits. |
| `scripts/seed_catalog.py` | Reads `photos.json`, sets each product's `images` to the photo URLs and writes the credits file. |
| `data/products.json` | **Regenerated.** Only the `images` field changed (photo URLs instead of `/products/*.svg`). Ids, names, prices and stock are identical. |
| `data/catalog_jsonlines.json` | **Regenerated.** Only the `image` field changed. |
| `scripts/validate_data.py` | Accepts `https://images.unsplash.com/...` image URLs (and still checks local image files). |
| `web/next.config.ts` | Allows images from `images.unsplash.com`. |
| `web/app/page.tsx` | Hero, category tiles, offers banner and rider story use photos from `brand.ts`. The "shop by bike" silhouettes are unchanged. |

All photos are under the [Unsplash License](https://unsplash.com/license): free to use, including commercially, with no permission needed. I checked every photo by eye: right item type, no visible brand logos, and women's items shown with women or product-only shots. The photos show the **type** of item, not the exact fictional product. Product-page galleries show two photos.

### Deploy, tests and docs
| File | Change |
|---|---|
| `scripts/deploy_shop.sh` | New `SERVICE_NAME` setting, default **`shop-northline`**, so this store can run next to the RE store (`shop`) in the same Google Cloud project. |
| `scripts/test_dialogflow_path.mjs` | Checks `/wishlist` instead of the RE logo file. |
| `CLAUDE.md` | Same as the RE version's committed file, plus a note describing this variant. (The rewritten `CLAUDE.md` in the RE folder, which described a different stack, was **not** used here; see section 4.) |
| `DESIGN_NOTES.md`, `data/DATA.md`, `docs/RUN_LOCALLY.md` | Short notes about the new name, colours and photos. |
| `docs/CHANGES_FROM_RE_VERSION.md` | This file. |

### Unchanged
Everything else is identical to the RE version, including:
- the Python functions (`functions/`) and the tool specs (`agent/tools/`)
- `scripts/env.sh`, `Dockerfile` and the deploy guide steps
- the assistant logic (`web/lib/assistant/*` apart from `prompts.ts`), the cart and all page layouts
- product **ids** (they still use the `RE-XXX-000` format, because renaming them would change every test, the agent examples and the GCP data for no visible gain)
- the bike model names used for fitment

---

## 2. What to do in your Google Cloud project

Choose **one** of these.

### Option A: run both stores in the same project (recommended)
The tools and the agent work for both stores. The store builds its product cards from its **own** copy of the catalog (by id), so the RE store keeps its look and this one shows photos.
1. In Cloud Shell, clone this repo next to the RE one and `cd` into it.
2. Copy your filled-in `scripts/env.sh` from the RE repo (same project, agent and data store), then `source scripts/env.sh`.
3. Deploy the store as a second Cloud Run service:
   ```bash
   ACCESS_CODE=pick-a-code bash scripts/deploy_shop.sh      # creates "shop-northline"
   ```
4. Optional: in the agent's playbook, the goal sentence can stay as it is, because the agent doesn't say the store name in replies. Only change it if you build a separate agent for this version.
5. Optional: if you want the **tools** to return photo URLs too (they only pass them through; the store doesn't use them), redeploy the functions from this repo with `bash functions/deploy_all.sh`. Note that the RE store keeps working either way.

### Option B: a separate project, or a full separate setup
Follow `docs/GCP_DEPLOY_GUIDE.md` from step 1 with this repo. The only differences:
- Step 5 uploads this repo's `data/catalog_jsonlines.json` (same products, photo URLs in `image`).
- Step 9: name the playbook "Northline Gear Guide" (agent/README.md says so).
- Step 10 creates the service `shop-northline`. Use `SERVICE_NAME=shop` if you prefer the old name in a fresh project.

### If you only want to copy the changes into your existing RE repo on the GCP machine
Copy these files from this repo over the RE ones:

```
web/lib/brand.ts                 (new)
web/app/globals.css
web/app/layout.tsx
web/app/page.tsx
web/app/icon.svg
web/app/checkout/page.tsx
web/app/wishlist/page.tsx
web/components/shop/bits.tsx
web/components/shop/ShopView.tsx
web/components/layout/Header.tsx
web/components/layout/Footer.tsx
web/components/assistant/Assistant.tsx
web/lib/assistant/prompts.ts
web/next.config.ts
data/photos.json                 (new)
data/PHOTO_CREDITS.md            (new)
data/products.json
data/catalog_jsonlines.json
scripts/seed_catalog.py
scripts/validate_data.py
scripts/deploy_shop.sh
```
Then run `python3 scripts/validate_data.py` (expect `0 errors`) and `bash scripts/deploy_shop.sh`.

---

## 3. Tested (on the build machine, mock mode)
| Check | Result |
|---|---|
| `python scripts/validate_data.py` | 0 errors |
| `node scripts/run_test_prompts.mjs` | 272/272 checks passed |
| `node scripts/check_tool_parity.mjs` | 39/39 identical |
| `python functions/tests/test_functions.py` | 29 passed |
| Lint, type check, production build | pass |
| Visual check | home, listing, product page, chat panel |

Not run on Google Cloud yet.

## 4. Note about CLAUDE.md
When this repo was created, the RE folder's `CLAUDE.md` had been rewritten (uncommitted) to describe a different stack: one `shop` Cloud Function with Conversational Messenger, and no Next.js. You chose to keep the current build, so this repo uses the `CLAUDE.md` that matches it. The RE folder's rewritten file was left as it is.
