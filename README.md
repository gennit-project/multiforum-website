# Multiforum website

The public marketing website for [Multiforum](https://multiforum.net), an
open-source community platform where one post can belong to multiple forums
without creating duplicate copies.

The site introduces Multiforum's crossposting model, downloads, wikis, event
calendars, moderation tools, plugins, hosted demo, and self-hosting options. It
links to the following related projects:

- [Multiforum documentation](https://docs.multiforum.net/)
- [Frontend](https://github.com/gennit-project/multiforum-nuxt)
- [Backend](https://github.com/gennit-project/multiforum-backend)
- [Plugin registry](https://github.com/gennit-project/multiforum-plugins)

## Technology

This is a single-page [Nuxt](https://nuxt.com/) website using
[Nuxt Content](https://content.nuxt.com/) for the page copy. The main content
lives in [`content/index.md`](content/index.md), while the page layout and visual
components live under [`app/`](app/).

## Run locally

You will need Node.js 20.19 or newer. Node.js 22 is recommended.

```bash
git clone https://github.com/gennit-project/multiforum-website.git
cd multiforum-website
npm install
npm run dev
```

Nuxt will print the local URL when the development server is ready. It is
usually <http://localhost:3000>.

No environment variables or external services are required to run the site.

## Other commands

```bash
# Check the TypeScript and Vue code
npm run type-check

# Create a production build
npm run build

# Preview the production build locally
npm run preview

# Generate a static version of the site
npm run generate
```

## Editing content

Most marketing copy can be changed in [`content/index.md`](content/index.md).
The page reads that front matter through the schema in
[`content.config.ts`](content.config.ts).

Reusable brand assets and favicon source files are stored in [`brand/`](brand/).
Browser-ready images and metadata assets are stored in [`public/`](public/).

## License

Multiforum is released under the MIT License.
