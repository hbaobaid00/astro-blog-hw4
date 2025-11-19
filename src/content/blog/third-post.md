---
title: "CSE 134B Assignment — Astro Part 5"
description: "How I built this site for my homework."
pubDate: 2025-11-18T12:00:00
---

This site was built as part of **CSE 134B: Web Client Languages**, specifically the assignment on Astro. The goal was to show that I understand how to structure a static site using modern tools.

Here’s what I ended up implementing:

### Reusable Layouts
I created a `BaseLayout.astro` file that defines:
- the page’s HTML structure  
- the header + footer  
- the global stylesheet  
- a slot for all page content  

Every page in this site uses the same layout, which keeps everything consistent.

### Reusable Components
Small pieces like the header, footer, and blog post cards each live in their own component files.  
This keeps the code clean and easy to maintain.

### Content Collections
Astro’s content collection system automatically validates frontmatter and helps organize all the blog posts.  
It also made it easy to display a list of posts on the homepage.

### Static Rendering
Since Astro outputs static HTML, the site is fast, predictable, and deployable basically anywhere.

### Reflection
Building this for class actually helped me understand:
- how modern static site generators work  
- why separating content from layout matters  
- how few moving parts you actually need for a fast website  

Overall, this assignment helped me see Astro as a clean middle ground between hand-written HTML and heavy JS frameworks.