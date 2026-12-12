# Bad Date — Worst UI Competition

**A simple task, made worse.**

Bad Date is an intentionally user-hostile date picker created by Amogh Mani Tripathi using Figma Make for the Worst UI Competition at IIIT Delhi. It explores the difference between a technically functional interface and a genuinely usable one.

[View the original Figma Make project](https://www.figma.com/make/SqhU6Qg18rtIiukNGjxnki/Worst-UI-Competition?p=f)

## The experience

- Find a date between 1 January 2000 and 31 December 2050 through binary-search-style questions instead of using a calendar.
- Navigate shuffled date tiles, repeated confirmations and a Roman numeral input that accepts anything.
- Endure simulated errors and chase a moving Submit button before seeing the selected date.

The inconvenience is intentional: this is a satirical design experiment, not a recommendation for accessible or production UI.

## Technology

React 19, TypeScript, Vite 8, Tailwind CSS 4 and custom CSS. The original interface loads DM Sans and Space Mono via Google Fonts.

## Run locally

Use Node.js 22.12+ or a compatible newer release and npm.

```sh
npm install
npm run dev
```

To build for production:

```sh
npm run build
```

Run the original date-search tests using Node.js 22:

```sh
node --experimental-strip-types --test src/search.test.ts
```

All three date-search tests passed, including exhaustive coverage of the supported date range. The full dependency install and production build could not be verified because the preparation environment could not reach the npm registry.

## Export notes

The application source in `src/` and original package manifest are preserved. The Figma-specific Vite configuration referred to a missing `.figma/make/site.json`, so a minimal standalone Vite configuration and HTML entry point replace that hosting integration. The Figma-only hosting configuration and default favicon are not required to run the standalone app and are omitted. No deployment is configured.

## Author and credits

- Amogh Mani Tripathi — [@amoghlabs](https://github.com/amoghlabs)
- Competition: Worst UI Competition at IIIT Delhi (as described by the author).
- Created with Figma Make. Dependencies and fonts retain their respective licenses.

No project-wide license has been assigned.
