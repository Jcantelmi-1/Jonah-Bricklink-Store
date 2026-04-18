# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at localhost:3000
npm run build     # production build (also validates TypeScript)
npm run lint      # ESLint
```

## Architecture

**Next.js 16 App Router** project that fetches a BrickLink store's inventory server-side and presents it as a public-facing storefront.

```
lib/bricklink.ts              # OAuth 1.0a signing + BrickLink REST API calls
app/api/inventory/route.ts    # HTTP endpoint with 1-hour in-memory cache
app/page.tsx                  # Server component: calls getInventory() directly, ISR revalidate=3600
components/InventoryGrid.tsx  # Client component: search + filter state
components/FilterPanel.tsx    # Dropdowns for item type and color
components/SearchBar.tsx      # Text search input
components/ItemCard.tsx       # Individual item display with image + BrickLink link
```

### Key design decisions
- `page.tsx` calls `lib/bricklink.ts` **directly** (not via the API route) to avoid self-referencing HTTP fetches during static generation.
- The `/api/inventory` route exists for any future client-side refresh needs.
- BrickLink credentials are **server-only** — never sent to the browser.
- Images are served from BrickLink's CDN (`img.bricklink.com`) with `unoptimized` since they're external; a brick emoji fallback handles 404s.

## Environment Variables

Copy `.env.local` and fill in your BrickLink API credentials from [bricklink.com/v3/api.page](https://www.bricklink.com/v3/api.page):

```
BRICKLINK_CONSUMER_KEY=
BRICKLINK_CONSUMER_SECRET=
BRICKLINK_TOKEN=
BRICKLINK_TOKEN_SECRET=
NEXT_PUBLIC_STORE_NAME=My BrickLink Store   # displayed in the header
```

Register for API access at `https://www.bricklink.com/v2/api/register_consumer.page`. You must be a registered BrickLink seller. The API uses OAuth 1.0a with 4 static tokens (no dynamic handshake).

## BrickLink API Notes
- Rate limit: 5,000 requests/day — the 1-hour cache keeps production usage well under this.
- Inventory endpoint: `GET /inventories?status=Y` returns active for-sale listings.
- Part images: `https://img.bricklink.com/ItemImage/{typeCode}L/{colorId}/{itemNo}.jpg` — no auth required.
- Item type codes: `P`=Part, `S`=Set, `M`=Minifig, `B`=Book, `G`=Gear (see `TYPE_MAP` in `lib/bricklink.ts`).
