# Apelu Island Cafe website

Plain HTML, CSS and JavaScript. No build step, no paid services.

Phone version: all files sit together, with no folders. Colours are at the top of `styles.css`; hours and social links are  in `site-config.js`.

## Publish with GitHub Pages
1. Create a free account at github.com and verify your email.
2. Click **+ > New repository**. Name it `apelu-island-cafe`, choose **Public**, click **Create repository**.
3. Click **uploading an existing file**. Unzip first, then tap **choose your files** and select every file. `index.html` must be at the top level. Click **Commit changes**.
4. Go to **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then **Save**.
5. Wait a few minutes and refresh. Your address appears at the top: `https://USERNAME.github.io/apelu-island-cafe/`

## Turn on the contact form (required once)
1. On the published site, send a test message from the Contact page.
2. FormSubmit emails an activation link to apeluisland@gmail.com. Click it (check spam).
3. Send a second test and confirm it arrives.
4. Optional: the activation email offers a random alias. Put it in place of the email address in the form's `action` in `contact.html` to reduce spam.

Until step 2 is done, messages are not delivered.

## Updates
To edit on GitHub: open the file, click the pencil icon, change it, **Commit changes**.

- **Hours and social links:** `site-config.js`.
- **Menu:** in `menu.html`, each item is one `<li>` with a name, price and description. Copy or delete lines as needed. Remove the "online menu is on the way" paragraph when done. Update the four featured items in `index.html`.
- **Story:** in `about.html`, find the `OWNER` comment.
- **Photos:** upload next to the other files (JPG or WebP, about 1600px on the long side, under 300 KB). In the HTML, change for example `pastry.svg` to `pastry.jpg`, and rewrite the `alt` description. In `gallery.html` change both the `href` and the `src`, remove "(illustration)" from the caption, and remove the illustrations notice. Use only photos you own or have permission to use.
- The header and footer are repeated in each HTML file, so change them in all of them.

## Search visibility (after publishing)
1. In each page's `<head>`, replace `YOUR-SITE-URL` and remove the `<!--` and `-->` around those tags.
2. Replace `YOUR-SITE-URL` in `sitemap.template.xml`, rename it `sitemap.xml`, and update `robots.txt`. (On a project address like the one above, search engines ignore `robots.txt`, so submit the sitemap in Search Console.)
3. Add the site to Google Search Console and your Google Business Profile.

## Custom domain (optional)
Buy a domain, enter it under **Settings > Pages > Custom domain**, follow GitHub's DNS instructions, then tick **Enforce HTTPS**.
