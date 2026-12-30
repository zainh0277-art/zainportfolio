# Zain Hassan: portfolio

My portfolio as an aspiring financial analyst. It shows my projects on Fauji Fertilizer, five chip companies, RetailIQ and SQL, with charts made from the real project data.

Live site: https://zainportfolio-007.web.app

Built with Next.js and TypeScript. It is a static site on Firebase Hosting.

## Run it

Use Node.js 22.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

`npm run build` writes the site to `out/`.

## Where things are

| File | What it holds |
|---|---|
| `src/data/site.ts` | Contact links and the numbers behind the charts |
| `src/app/page.tsx` | All the text on the page |
| `src/app/globals.css` | Colors and layout |
| `src/components/` | The company panel, the risk chart and the picture viewer |
| `public/work/` | Screenshots of the projects |
| `public/Zain_Hassan_CV.pdf` | The CV. Replace this file to update it |
| `scripts/check-browser.mjs` | Checks for phone and computer sizes |

## Where the numbers come from

- Fauji Fertilizer: `ffc_annual_clean.csv` and `ffc_operations_clean.csv` in [FFC-Intelligence-Analytics](https://github.com/zainh0277-art/FFC-Intelligence-Analytics)
- Chip companies: `market_prices_clean.csv` in [semiconductor-sector-intelligence](https://github.com/zainh0277-art/semiconductor-sector-intelligence), 4 January 2021 to 31 December 2025. Return is CAGR, volatility is yearly (252 trading days), and the worst fall is the maximum drawdown

## Publishing

A push to `main` checks the site and publishes it to Firebase. The workflow needs the repository secret `FIREBASE_SERVICE_ACCOUNT_ZAINPORTFOLIO_007`. Never put a key or password in the code.

## Contact form

The form uses FormSubmit. The first message sends an activation email to the inbox. Open it once, then send a second message to check that it arrives.

The font is Archivo, under the SIL Open Font License.

My projects are for learning. They are not investment advice.
