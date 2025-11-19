# Hisham’s Astro Blog

This is a simple and fast static blog site built with **Astro**. The goal of this project is to practice building static sites, using layouts, Markdown content, and exploring features like the View Transition API.

## Tech Stack

- **Astro** – Static Site Generator (0kb JS by default)
- **Markdown** – For writing blog posts
- **Astro Content Collections** – For validating post metadata
- **CSS** – Global styling included in `global.css`
- **(Optional)** View Transition API – For smooth page transitions (experimental)

## Project Structure

```
.
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── content/
│   └── styles/
├── astro.config.mjs
└── package.json
```

## Writing a Blog Post

Create a new Markdown file under:

```
src/content/blog/
```

Example:

```md
---
title: "My New Post"
pubDate: 2025-02-11T12:00:00
description: "Testing my Astro blog"
---

This is where the content of your blog post goes!
```

## Running the Project

```
npm install
npm run dev
npm run build
npm run preview
```

## Features

- Fast, static site (no JS required)
- Markdown-powered blog system
- Auto-generated blog routes
- Global header/footer layout
- Static-hosting ready

##  Notes

- Always include a timestamp in dates to avoid timezone issues.
- Do **not** put headers/nav UI inside Markdown pages.
- Attempted a View Transition API implementation but was unsuccessful.

## Deployment

Link to the Deployed site can be found [here](https://astro-site-hw4.netlify.app/)!
