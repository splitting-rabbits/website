This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Literature and Sanity Studio

The public Literature section reads published content from Sanity. It includes
the Literature hub, Poetry and Articles lists, and individual pages at
`/literature/poetry/[slug]` and `/literature/articles/[slug]`. New published
poems and articles are added to the appropriate list automatically.

### Connect the Studio

1. Sign in at [sanity.io/manage](https://www.sanity.io/manage) and create a
   Sanity project. Create a dataset named `production` if the project does not
   already have one.
2. Copy `.env.example` to `.env.local` in the website project.
3. In the Sanity project settings, copy the **Project ID** into
   `NEXT_PUBLIC_SANITY_PROJECT_ID`. Keep
   `NEXT_PUBLIC_SANITY_DATASET=production`.
4. Add the website origins to the Sanity project's **API > CORS origins**:
   `http://localhost:3000` for local work and the full deployed site origin
   (for example, `https://www.example.com`) for the live site. Enable credential
   access for the origins so the Studio can sign in.
5. Restart the website (`npm run dev`) and open
   [http://localhost:3000/studio](http://localhost:3000/studio). Sign in with
   the Sanity account that has access to the project.
6. Add the same two environment variables to the website's hosting provider
   before deploying. Redeploy after changing hosting environment variables.

The project ID and dataset are public configuration values. The public website
reads published content from the dataset; the Sanity Studio requires an
authenticated Sanity account to create and publish content. Do not put a
Sanity API token in a `NEXT_PUBLIC_` variable. The website needs public read
access to published content in its dataset; keep write access restricted to
authenticated Studio users.

### Add and publish a poem or article

1. In `/studio`, choose **Create new** and select **Poem** or **Article**.
   The choice preselects the right section and page style.
2. Enter the title. In **Page address**, select **Generate** to create its URL.
3. Add the writing:
   - Poems: paste the poem into **Poem text**. For an image-based poem, choose
     the artwork or photo page style and upload the image. Optional words over
     the image can be set with line breaks, alignment, position, and color.
   - Articles: add one or more **Article sections**. Type or paste text, add
     optional images and captions, then drag sections to put them in order.
4. Use **Design** to select the page background. Articles can also choose a
   different header background color, text color, and optional header image.
   Every uploaded image needs a short accessibility description.
5. Select **Publish**. The piece appears on the public site under its category;
   the Articles list and Literature hub update automatically (usually within a
   minute).

Unpublished drafts are not shown on the public website. The Studio can be
opened by the client directly at `/studio` on the deployed website.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
