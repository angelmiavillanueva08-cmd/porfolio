# Developer Portfolio

Static, dependency-free site. Open `index.html` in a browser to preview.

## Folder structure

```
portfolio/
├── index.html        page shell + SEO metadata
├── css/styles.css    colors (see :root), layout, components
├── js/data.js        ALL content (edit this)
├── js/main.js        renders components from data.js
├── images/           project shots, photo, og.png (1200×630)
└── files/            resume.pdf
```

## Everyday updates (edit `js/data.js` only)

- **Add a project:** copy a block inside `projects`, change the values, save. Put images in `images/` and use `"images/name.webp"`. Set `featured: false` to hide one. Keep 3–6 featured.
- **Add a certification:** add an object to `certifications` (`name, issuer, date, credentialId, url, badge`). Use `badge` for the certificate image in `images/`; Verify opens its image and details. Set `url` to an external verification page when available, or leave it `""`.
- **Skills:** add, rename or delete groups in `skills`. Each is `{ category, items[] }`.
- **Experience / education:** add an object to `experience`. `type` can be Work, Education, Internship, Freelance or Volunteer.
- **Contact details & links:** edit `links` and `contact`. Replace the placeholder name, email and URLs in `person`.
- **Colors:** change the variables at the top of `css/styles.css`.

Also update the `<title>`, description and Open Graph tags in `index.html`, since search and social crawlers read that file directly.

## Contact form

The form needs a form service. Create a free form at Formspree (or enable Netlify Forms) and paste its URL into `contact.formEndpoint`. Until then it shows a friendly "not connected" message. Use an email address you are comfortable having public, because it appears on the page.

## Deploy (free)

**GitHub Pages:** create a repo, upload the contents of this folder, then go to Settings → Pages → Deploy from branch → `main` / root. Your site appears at `https://username.github.io/repo/`.

**Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo (no build command, publish directory `.`).

**Vercel:** import the repo, framework "Other", no build command, output directory `.`.

## Improvement ideas

- **SEO:** add `og:url`, a canonical link, `sitemap.xml`, `robots.txt` and JSON-LD `Person` markup. Because content is rendered by JavaScript, put your name, title and bio directly in `index.html` as well for best indexing.
- **Accessibility:** check every image has real alt text, test with a keyboard and a screen reader, and run Lighthouse and axe.
- **Performance:** export images as WebP or AVIF (under 150 KB), keep sizes close to display size, and use a custom domain with HTTPS and caching headers.
