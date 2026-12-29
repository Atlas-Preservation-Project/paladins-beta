# Contributing

Contributions are especially needed to help recover and archive more of the
original Paladins website. There are many pages still to recover, so help from
contributors is very welcome.

## Pages to recover

Please prioritize pages published from **2016 through early 2018**, using the
[Internet Archive Wayback Machine](https://web.archive.org/web/*/http://www.paladins.com/).
News articles are a particularly important part of this effort. Other missing
pages from this period are welcome too.

For each page, use an archived capture to verify its content and structure.
Include a link to the specific Wayback Machine capture in the pull request
description so others can check the source. Keep the original publication date
separate from the archive capture date, and do not guess at missing details.

## Adding news articles

Write news articles as Markdown files in `src/content/news/`. This keeps the
archive easy to maintain and lets the site generate article pages from a
consistent format. Use the existing articles as examples. The frontmatter
supports these fields:

```md
---
title: "Article title"
categories: ["Featured News", "News"]
excerpt: "A short summary of the article."
image: "/img/article-image.jpg"
postId: 1234
order: 1
featured: false
date: 2017-06-01
---

Article text goes here.
```

`title` and `image` are required. `date`, `postId`, `order`, `excerpt`, and
`featured` are optional; categories can be omitted. Only include metadata that
can be supported by the archived source. Use an existing local image when it
matches the article, and do not add third-party assets unless you have the
rights to share them.

For other kinds of pages, follow the existing Astro page structure under
`src/pages/` and keep the reconstruction focused on the archived site.

## Pull requests

- Explain which page or article is being recovered and link the Wayback Machine
  capture used as the source.
- Keep each pull request focused on a page or a closely related set of pages.
- Open an issue if you are unsure how to handle an incomplete or conflicting
  capture.
- Do not submit copyrighted assets unless you have the rights to share them.
- Keep the fan-project disclaimer intact.

See [`docs/ASSETS.md`](docs/ASSETS.md) for asset provenance and third-party
content notices.
