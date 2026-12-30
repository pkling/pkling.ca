# pkling.ca personal web page

Plain HTML and CSS, with no build step. Edit `index.html` or `style.css` and commit to `main`. GitHub Pages deploys changes automatically.

To preview locally (not generally needed):

```
python3 -m http.server
```

`CNAME` sets the custom domain, and `.nojekyll` tells GitHub Pages to serve the files as they are.


When you change `style.css`, also raise the number in `style.css?v=2` in `index.html`, so that returning visitors don't get the new page with their browser's saved copy of the old styles.
