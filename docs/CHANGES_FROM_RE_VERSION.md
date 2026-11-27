# Changes from the RE version

This repo is the **neutral-brand variant** of the Royal Enfield demo. It's the same store, assistant, tools and agent design, with four changes:

1. **Name**: "Northline Moto Gear", with the assistant renamed "Ask Northline". There's no Royal Enfield logo or name in the UI.
2. **Colours**: blue replaces every red. Black and white are unchanged.
3. **Photos**: real free-licence photos (Unsplash) replace the placeholder artwork, for products and page images.
4. **Catalog size**: 500 fictional products instead of 75. The original 75 are unchanged; 425 new ones are generated.

The first commit in this repo ("Baseline") is an exact copy of the RE version. To see every changed line:
```bash
git diff 7fb82b5 HEAD --stat
git diff 7fb82b5 HEAD -- web/app/globals.css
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
| `data/photos.json` | **New.** Unsplash photos (id + photographer), the two hand-picked photos for each of the original 75 products, photo pools for the generated products, and the page photos. **To change a photo, edit this file and rerun `python scripts/seed_catalog.py`.** |
| `data/PHOTO_CREDITS.md` | **New, generated.** Photographer credits. |
| `scripts/seed_catalog.py` | Reads `photos.json`, sets each product's `images` to the photo URLs and writes the credits file. |
| `data/products.json` | **Regenerated.** Only the `images` field changed (photo URLs instead of `/products/*.svg`). Ids, names, prices and stock are identical. |
| `data/catalog_jsonlines.json` | **Regenerated.** Only the `image` field changed. |
| `scripts/validate_data.py` | Accepts `https://images.unsplash.com/...` image URLs (and still checks local image files). |
| `web/next.config.ts` | Allows images from `images.unsplash.com`. |
| `web/app/page.tsx` | Hero, category tiles, offers banner and rider story use photos from `brand.ts`. The "shop by bike" silhouettes are unchanged. |

All photos are under the [Unsplash License](https://unsplash.com/license): free to use, including commercially, with no permission needed. I checked every photo by eye: right item type, no visible brand logos, and women's items shown with women or product-only shots. The photos show the **type** of item, not the exact fictional product. Product-page galleries show two photos.

### 500 products
| File | Change |
|---|---|
| `scripts/catalog_extended.py` | **New.** Generates 425 more fictional products from templates (series names are invented, from Indian places and regions). Covers all 12 categories with men's, women's and unisex lines, realistic prices, discounts, low stock, sizes, certifications, and 5 bike-specific accessories plus 1 luggage item for each of the 14 bikes. Deterministic: the same output every run. |
| `scripts/seed_catalog.py` | Calls the generator after the original 75, then gives each generated product two photos from a category pool (`assign_pool_photos`). The original 75 keep their hand-picked photos. |
| `data/photos.json` | 152 photos (99 more, each checked by eye) and 34 photo **pools**: per category, a women's pool per category, and type pools such as jeans, seats, lights, mugs and bottles. |
| `data/products.json`, `data/catalog_jsonlines.json` | **Regenerated:** 500 products / 500 lines. The first 75 products are byte-for-byte the same as before. |
| `scripts/validate_data.py` | Expects 400-600 products (was 60-80) and rejects duplicate product names. All other checks unchanged. |
| `web/components/shop/ShopView.tsx` | The listing shows 48 products, then a **Show more** button (48 at a time); any filter or sort change starts again from the top. Keeps the page fast with 500 products. |
| `web/lib/assistant/mock/respond.ts` | After a "no exact match, here are the closest" reply, the mock assistant no longer also asks a clarifying question (bigger result sets made that happen for "pink tractor boots"). |
| `docs/test-runs/2026-11-27-northline-500-mock.txt` | Transcript of the test run on 500 products. |

Catalog mix: 60 jackets, 40 pants, 55 helmets, 45 gloves, 35 boots, 35 protection, 40 luggage, 80 bike accessories, 45 tees, 25 hoodies, 20 caps, 20 merch. Gender: 157 men's, 74 women's, 269 unisex. 233 discounted, 44 low-stock, 97 bike-specific. Prices ₹390 to ₹32,990.

### Deploy, tests and docs
| File | Change |
|---|---|
| `scripts/deploy_shop.sh` | New `SERVICE_NAME` setting, default **`shop-northline`**, so this store can run next to the RE store (`shop`) in the same Google Cloud project. |
| `scripts/test_dialogflow_path.mjs` | Checks `/wishlist` instead of the RE logo file. |
| `CLAUDE.md` | Same as the RE version's committed file, plus a note describing this variant. (The rewritten `CLAUDE.md` in the RE folder, which described a different stack, was **not** used here; see section 4.) |
| `DESIGN_NOTES.md`, `data/DATA.md`, `docs/RUN_LOCALLY.md` | Short notes about the new name, colours and photos. |
| `docs/CHANGES_FROM_RE_VERSION.md` | This file. |
| `.gitignore` | `reference/` (website screenshots) and `docs/gcp-reference/` (earlier client's PDFs) are not published in this repo. They exist only on the build machine; copy them from the RE repo if you need them. |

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

> **500 products and Google Cloud:** the search index and the tool functions need the new catalog, or the agent will only find the original 75. Steps 5-8 below handle that: re-upload `data/catalog_jsonlines.json`, re-import it into the data store, and redeploy the functions.

### Option A: run both stores in the same project (recommended)
The tools and the agent work for both stores. The store builds its product cards from its **own** copy of the catalog (by id), so the RE store keeps its look and this one shows photos.
1. In Cloud Shell, clone this repo next to the RE one and `cd` into it.
2. Copy your filled-in `scripts/env.sh` from the RE repo (same project, agent and data store), then `source scripts/env.sh`.
3. Deploy the store as a second Cloud Run service:
   ```bash
   ACCESS_CODE=pick-a-code bash scripts/deploy_shop.sh      # creates "shop-northline"
   ```
4. Optional: in the agent's playbook, the goal sentence can stay as it is, because the agent doesn't say the store name in replies. Only change it if you build a separate agent for this version.
5. **Needed for 500 products:** the agent's tools must know the new products. Either:
   - **Separate data store and functions** (cleanest, keeps the RE store at 75): create a second data store and second functions for this version (guide steps 5-8 with this repo, using a different `BUCKET`, data store name and function names), or
   - **Shared** (simplest): upload this repo's `data/catalog_jsonlines.json`, re-import it into the existing data store (Import, then "Full" so it replaces the old items), and redeploy the functions from this repo (`bash functions/deploy_all.sh`).
     The RE store keeps working: it only shows products its own catalog knows (the original 75) and quietly drops ids it doesn't know, so its chat would show fewer cards when the agent picks a new product. Use the separate option if that matters.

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
web/components/shop/ShopView.tsx
web/lib/assistant/prompts.ts
web/lib/assistant/mock/respond.ts
web/next.config.ts
data/photos.json                 (new)
data/PHOTO_CREDITS.md            (new)
data/products.json
data/catalog_jsonlines.json
scripts/seed_catalog.py
scripts/catalog_extended.py      (new)
scripts/validate_data.py
scripts/deploy_shop.sh
```
Then run `python3 scripts/validate_data.py` (expect `0 errors`) and `bash scripts/deploy_shop.sh`.

---

## 3. Tested (on the build machine, mock mode)
| Check | Result |
|---|---|
| `python scripts/validate_data.py` | 0 errors |
| `node scripts/run_test_prompts.mjs` | 343/343 checks passed (500 products: more products shown, so more checks) |
| `node scripts/check_tool_parity.mjs` | 39/39 identical |
| `python functions/tests/test_functions.py` | 29 passed |
| Lint, type check, production build | pass (512 static pages, including all 500 product pages) |
| Visual check | home, listing, product page, chat panel |

Not run on Google Cloud yet.

## 4. Note about CLAUDE.md
When this repo was created, the RE folder's `CLAUDE.md` had been rewritten (uncommitted) to describe a different stack: one `shop` Cloud Function with Conversational Messenger, and no Next.js. You chose to keep the current build, so this repo uses the `CLAUDE.md` that matches it. The RE folder's rewritten file was left as it is.
