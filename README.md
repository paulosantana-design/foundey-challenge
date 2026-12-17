# Foundey · Product Designer Challenge

[Open the challenge](https://paulosantana-design.github.io/foundey-challenge/)

A first pass at a fulfillment dashboard. All names, status changes and records are illustrative. There is no connection to any production operations system.

## Explore

- [Design system](https://paulosantana-design.github.io/foundey-challenge/design-system/) · Getting started, foundation topics and interactive component pages with copyable TSX, props and accessibility guidance.
- [Documentation](https://paulosantana-design.github.io/foundey-challenge/documentation/) · Problem framing, risks, assumptions, priorities and a [five-page submission PDF](public/fulfillment.pdf).
- [Site](https://paulosantana-design.github.io/foundey-challenge/site/) · The dashboard opens on **My tasks**. Switch to **Team tasks**, find order #4821 and choose **Review**, then **Start review**. Return to **My tasks**, choose **Open** and **Finish review**. The resolved task offers **View details**, and **Recent activity** records the handoff. Reset the sample shift under **Settings**.

## Architecture

The catalog and the prototype import React components and semantic CSS variables from the same npm workspace, [@studio/ui](packages/ui). The package is local to this repository. No separate registry or external code service is required. Change the package, build once, and both consumers update together.

The library accepts generic data, callbacks and content. It has no knowledge of fulfillment or Foundey. The host owns assignment, navigation, ranking, search results and task summaries. The ranked queue keeps urgency order. Other catalogs and navigation use alphabetical order. The sample shift lives in session storage. Appearance and density are browser preferences.

[Radix Colors](https://www.radix-ui.com/colors) provides the light and dark scales. No project Figma file was supplied. The host loads DM Sans and Inter through Fontsource. Icons come from Lucide. The company mark comes from [Foundey](https://www.foundey.com). The [parcel](docs/cover.md) connects the cover to the first order. The initial exploration and implementation used AI assistance.

## Submission

[Foundations](https://paulosantana-design.github.io/foundey-challenge/design-system/foundations/) documents color aliases, typography, Lucide icons, corner radii and motion. The [submission PDF](https://paulosantana-design.github.io/foundey-challenge/fulfillment.pdf) includes direct links to the prototype, catalog, documentation and source.

Paulo Santana led product framing, interaction and visual direction, reviewed working iterations and made the design decisions. Codex supported implementation, browser verification, documentation and PDF production. The project uses illustrative records. The proposed evaluation is a plan for research.

## Local development

Use Node.js 22.12 or later with npm.

1. Run `npm ci`.
2. Run `npm run dev` for development.
3. Run `npm run build` to type-check, bundle and generate static entry points.
4. Run `npm run preview -- --base=/foundey-challenge/` and open the printed URL.
5. With the preview running and Google Chrome installed, run `node scripts/test.mjs` in another terminal. Set BASE_URL to test a published site.
6. Run `node scripts/review.mjs` to capture reference screens and refresh the PDF. Rebuild to include the new PDF in the static output.

## Publishing

[GitHub Actions](.github/workflows/pages.yml) builds the main branch and deploys dist to GitHub Pages. Static paths in [routes.mjs](scripts/routes.mjs) allow direct navigation and refresh on every component and prototype page. A fork with a different project name should update the base path and canonical links.
