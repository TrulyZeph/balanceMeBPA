# BalanceMe

Website, app prototype and Instagram campaign for BPA 455 User Experience Design Team.

## Open it with no internet
Double-click `dist/index.html`. Everything is in that one file.

## Change it
1. Install Node.js 22 and open this folder in VS Code.
2. Run `npm install`, then `npm run dev`.
3. Run `npm run build` to update `dist/index.html`.

| View | Address |
|---|---|
| Website | `#top` |
| App | `#app` |
| Campaign artboard | `#campaign` |

| Folder | What goes there |
|---|---|
| `src/shared` | Colors, logo, beam, saved data |
| `src/site` | One file per website section |
| `src/app` | One file per screen, plus setup and the pause screen |
| `src/campaign` | The six-slide artboard |
| `campaign` | Slide images, 1080 x 1350 |
| `docs` | Team drafts |

## Put it online
1. Push this folder to a GitHub repository, on the `main` branch.
2. In Settings, Pages, choose GitHub Actions as the source.
3. Put the live address in `src/shared/config.ts` and push again. The QR codes appear.
4. Screenshot the slides at `#campaign` again so slide 6 has the QR code.

## How the beam works
The string sits at drift / (chosen + drift) of the beam, measured from the chosen end. There, weight x distance matches on both sides. When the times change, the string slides to its new spot, and the leftover turning force tips the beam until it arrives. Each shape's area matches its share of the time. See `src/shared/Beam.tsx`.
