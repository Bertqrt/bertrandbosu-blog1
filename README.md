# Bertrand Bosu

Personal blog, live at https://bertqrt.github.io/bertrandbosu-blog1/

Built with Jekyll and published by GitHub Pages. Every push to `main` rebuilds the site in about a minute.

## Where things live

| Path | What it is |
|---|---|
| `_posts/` | The posts ("Thoughts"). One Markdown file each, named `YYYY-MM-DD-title.md`. |
| `_config.yml` | Site settings: title, bio, social links, footer name, default share image, how long the new-post dot shows. |
| `_layouts/default.html` | The page shell: `<head>`, header, footer, back-to-top button, scripts. |
| `_layouts/post.html` | The layout for a single post. |
| `_includes/` | Reusable pieces: `header`, `footer`, `social` links, `post-meta` (read time and date), `written-with` credit. |
| `_sass/` | Styles, one file per part of the site. `assets/css/style.scss` imports them in order. |
| `assets/js/site.js` | All the site's JavaScript. |
| `assets/images/` | Favicons, the share-preview image and post thumbnails. |
| `index.md`, `rss.html`, `404.html` | The homepage, RSS page and not-found page. |

## Writing a post

```yaml
---
layout: post
title: "Post title"
date: 2026-10-12
excerpt: "One sentence shown on the homepage."
written_with: "Name"   # optional, adds a "Written with a friend" credit
image: /assets/images/thumb.jpg   # optional, thumbnail and share image
---
```

## Running it locally

```sh
gem install jekyll -v 3.10.0 jekyll-seo-tag jekyll-feed jekyll-sitemap
jekyll _3.10.0_ serve
```

Then open http://localhost:4000/bertrandbosu-blog1/
