# Wayfinder

A picture gallery for websites and interactive HTML pages. Open [index.html](index.html) in a browser to preview the site. No build step or installation is required.

![Wayfinder homepage](docs/preview.webp)

## Add a picture and a destination

1. Save a picture in [images](images/). A landscape image around 900 × 600 pixels works well.
2. Open [links.js](links.js). Copy one of the examples below just after the opening `[` to put it first in the collection. Keep the comma after the closing brace.
3. Change the title, optional description, image path and destination. Save and refresh the browser.

Use one destination per entry. Order in the file determines the order on the site. Search and filters update automatically.

### External website

A website opens in a new tab. Use the full address.

```js
{
  title: "My website",
  image: "images/my-photo.jpg",
  description: "A short note about this link.",
  url: "https://example.com/"
},
```

### Your own HTML file

Save the file inside [pages](pages/). For example, copy [focus.html](pages/focus.html) to `pages/my-tool.html` and replace its contents with your own HTML, CSS and JavaScript.

```js
{
  title: "My tool",
  image: "images/my-tool.jpg",
  page: "pages/my-tool.html"
},
```

### A short HTML snippet

For a few lines of your own trusted markup, use `html` with backticks. Use a separate file for code containing backticks or JavaScript template expressions.

```js
{
  title: "Hello",
  image: "images/hello.jpg",
  html: `<h1>Hello!</h1><p>This page opens inside the gallery.</p>`
},
```

HTML runs in a sandboxed viewer with scripts enabled. For previews opened directly from disk, keep the page self-contained. Browsers may block linked files inside the viewer. The close button always stays above the page. The two examples also handle Escape when focus is inside the page.

This repository is public. Include only content you intend to share, and keep passwords, keys and private data out of the site.

## Customize the site

Edit the name, headline and About text in [index.html](index.html). Layout and colors are in [style.css](style.css). The desktop and phone illustrations are [alpine.webp](images/alpine.webp) and [portrait.webp](images/portrait.webp).

The fonts are bundled with their [Bodoni Moda](fonts/bodoni-moda-OFL.txt) and [DM Sans](fonts/dm-sans-OFL.txt) licenses. See [artwork notes](docs/artwork.md) for the illustration prompts.
