# Ironline Plumbing

Plain HTML / CSS / JS. No build step, no dependencies.

```
index.html  services.html  emergency.html  contact.html
css/styles.css
js/main.js
images/                 <- filled by download_images.py
download_images.py
```

1. `python download_images.py` (once, needs internet)
2. Open `index.html`, or serve the folder: `python -m http.server 8000`

Fonts (Oswald, Source Sans 3) still load from Google Fonts, as before.

Social sharing: `images/og-image.jpg` (1200x630) is the link-preview image. The meta tags
in each page assume the site lives at https://ironlineplumbing.com — find/replace that
domain in the four .html files if yours is different (og:image and og:url must be absolute).
