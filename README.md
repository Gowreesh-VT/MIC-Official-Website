# MIC Official Site'25 Repository



The website of the Microsoft Innovations Club, VIT Chennai. Built with Next.js; all text, photos and links come from [Sanity](https://www.sanity.io/manage/project/v242o7ll).

## Editing the site

Open `/studio` on the website and sign in with your Sanity account. Press **Publish** and the site updates on the next visit. No code or deployment is needed.

- **New tenure:** open **Team**, press **+**, enter the years and publish. Add people inside its Core, Board and Department Leads. When it is ready, change **Site settings → Current tenure**, and the site switches to it. Visitors can still pick past tenures on the team page; a tenure later than the current one stays hidden.
- **Recruitment:** in **Site settings → Recruitment**, switch **Recruitment is open** on or off to show or hide the Join button.
- **Other images:** posters, logos and similar go in **Images**. Upload one and press **Copy link** to use it anywhere.
- **New editor:** invite them from the Sanity project's Members page.

## Running it locally

Needs Node.js 22.12 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

The Studio only accepts sign-ins from addresses listed under **API → CORS origins** in Sanity. `http://localhost:3000` is already there; a new website domain has to be added.

## How updates reach the site

Sanity calls `/api/revalidate` after each publish. The request is signed with `SANITY_REVALIDATE_SECRET`, which must be the same in the hosting settings and in the Sanity webhook "Refresh website". If the webhook fails, pages still refresh within about five minutes.

Content types are defined in `src/sanity/schemas`, and queries in `src/sanity/lib/content.ts`.
