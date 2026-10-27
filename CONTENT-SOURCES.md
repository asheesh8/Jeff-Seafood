# Content sources

## Restaurant menus

Imported October 26, 2026 from the restaurant’s [official menu page](https://jeffsseafoodvt.com/menus):

- [2026 lunch PDF](https://img1.wsimg.com/blobby/go/9fce0492-4571-4b54-a942-fd21038d4e9f/JeffsMenu_2026lunch.pdf): two pages; 38 dishes across Starters, Salads, Sandwiches, and Seafood & Pasta.
- [2026 dinner PDF](https://img1.wsimg.com/blobby/go/9fce0492-4571-4b54-a942-fd21038d4e9f/JeffsMenu_2026dinner.pdf): three pages; 37 dishes across Starters, Salads, Sea, Land, and Pastas, plus six desserts presented as the Dessert tab.

The PDFs were downloaded, rendered, and visually checked because their embedded text encoding is garbled. Names, prices, portion options, accompaniments, and service notices were transcribed; ingredient descriptions were normalized for readability. Lunch/dinner price differences and market prices are preserved. No drinks, wine, or kids’ menu data appeared on that page, so placeholder categories were removed.

The initial data lives in `app/lib/menu-data.ts`. Admin edits are stored independently and override these starting values. There is no automatic synchronization that could overwrite staff changes.

## Restaurant photos

Photos supplied in [Jeff's Seafood Photos](https://drive.google.com/drive/folders/1XUpo2KU1xBm65y0XA6yqIDKPTVySHY3q). Selected originals were converted to WebP for the website. The folder and originals were not modified.

| Website asset | Drive original | Use |
| --- | --- | --- |
| `public/media/main-bar.webp` | `IMG_20210531_224056815.jpg` | Illuminated main bar, home hero |
| `public/media/seafood.webp` | `20261001_125000~2.jpg` | Home menu section |
| `public/media/restaurant-exterior.webp` | `Menu (34).jpg` | Our Story |
| `public/media/party-platter.webp` | `20250730_115714~2.jpg` | Room for Parties |
| `public/media/kitchen.webp` | `Menu (18).jpg` | Jobs |

The original Jeff-and-truck photograph is omitted at the user's request because it has not been supplied.

The Our Story page retains the existing restaurant-origin facts (1979 truck, market and deli, 1989 North Main restaurant), with ownership history and current owners' names removed.

## Review excerpts

Short Google review excerpts by Rich, Jason Pierce, and Skyy Strike were observed on the [public Birdeye listing](https://reviews.birdeye.com/jeffs-maine-seafood-177771595407928) on October 26, 2026. This is a curated selection from publicly available review content, not a live Google Places integration. No review date, rating, or aggregate review count is represented as live. Each quote links to its source; the Google button links to the verified restaurant listing.

Refresh the curated quotations in `app/lib/reviews.ts` as needed. The Instagram link uses the existing restaurant account, `jeffsseafoodvt`.
