# Ashwin Dinesh: portfolio

My personal site: plain HTML and CSS, with no build step.

Each page is a folder with an `index.html`. The menu is repeated in every page, so change it in all five. The blog page lists posts from the blog's RSS feed by itself (`blog.js`).

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish

Live at https://ashwindmk.github.io/ashwin-portfolio/.

Push to `main`, with GitHub Pages set to deploy from the root of `main`.

`images/share.png` is the link preview: a 1200 x 630 screenshot of the top of the home page. Retake it when that part changes.

`downloads/app-analytics.apk` is the signed release build of App Analytics. Replace it when a new version is released.
