# Sorbu Paninoteca website

Open `index.html` in a browser. No build step. To publish on GitHub Pages, upload the *contents* of this folder (index.html, css, js, images) so `index.html` is at the top level.

## Editing
- **Menus:** in `index.html`, the `#print` panel is the printed menu and `#chalk` is the chalkboard. Copy an existing `.row` (printed) or `.crow` (chalkboard) block to add an item.
- **Hours:** change the table in the `#visit` section AND the `HOURS` object at the top of the status code in `js/main.js` (day numbers: 0 = Sunday ... 6 = Saturday, hours in 24-hour time). The "Open now" badge updates itself.
- **Colors and fonts:** the `:root` block at the top of `css/styles.css`.
- **Photos:** replace files in `images/` using the same filenames.
