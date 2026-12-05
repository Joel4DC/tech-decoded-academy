# Tech Decoded Academy

Official website for Tech Decoded Academy, a technology education initiative focused on practical, accessible learning through dedicated educational apps.

## Website

This is a responsive static website built with HTML, CSS and JavaScript for GitHub Pages.

## Local preview

Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch **main** and folder **/(root)**.
4. Save and wait for the deployment to finish.

The expected project URL is https://joel4dc.github.io/tech-decoded-academy/.

## Brand and pricing

The website presents the planned product model as a one-time payment of ₹499 per course app, with an ad-free learning experience. Prices and availability are labelled as planned until each app is launched.

## Contact

The contact section currently uses `techdecodedacademy@gmail.com` as a placeholder. Update it in `index.html` if the official academy email is different.

## Project structure

- `index.html` — homepage and primary sections
- `assets/css/styles.css` — responsive black-and-gold styling
- `assets/js/main.js` — mobile navigation and footer year
- `.nojekyll` — tells GitHub Pages to serve the static files without Jekyll processing
