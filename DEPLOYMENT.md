# Deployment
**Not deployed.** The live site has not been touched.

## Before launch
1. Confirm the facts listed in PROJECT_AUDIT.md.
2. Decide on the contact form. By default it opens the visitor's email app with the message written. To send directly, set `VITE_FORM_ENDPOINT` to a form service that accepts JSON, then rebuild and send a test.
3. Back up the current site.

## Publish
1. `npm install`, `npm run build`, `npm test`.
2. Upload everything inside `dist/` to the web root, including the hidden `.htaccess`. Any static host works.
3. On Apache, `.htaccess` sends old addresses such as `/about.php` to the new pages. On another host, recreate those redirects.
4. Check the homepage, one inner page, an old `.php` address, and a wrong address (it should show the 404 page).

The site must sit at the root of the domain. The address used in search tags and the sitemap is `SITE` in `src/data.js`.

To go back, restore the backup.

## Netlify
`netlify.toml` sets the build command, the `dist` folder, the Node version and the old `.php` redirects. Connect the GitHub repository and Netlify does the rest on every push. If you upload by hand instead, upload the `dist` folder, never the project folder: the project folder shows a blank page.
