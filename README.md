# Apelu Island Cafe website

A plain HTML, CSS and JavaScript website. There is nothing to install.

| File | What it is |
| --- | --- |
| `index.html` | Homepage |
| `menu.html` | Menu |
| `about.html` | About |
| `gallery.html` | Photo gallery |
| `visit.html` | Address, map and hours |
| `contact.html` | Contact details and form |
| `styles.css` | Colors, fonts and layout for every page |
| `script.js` | Mobile menu, gallery, contact form |
| `assets/images` | Patterns, icon, and your photos |
| `assets/fonts` | The two fonts and their free licenses |

In every page, look for comments that start with `EDIT:`. They mark what to change.

## Before you announce the site

- [ ] Menu names, prices and descriptions (`menu.html`)
- [ ] Featured items (`index.html`)
- [ ] Opening hours (`visit.html`)
- [ ] Your own photos on every page
- [ ] The owner's story (`about.html`)
- [ ] Social media links (`contact.html`, and the footer of all six pages)
- [ ] Owner approval of the Samoan wording and the patterns
- [ ] The cafe's own logo, if it has one (`assets/images/favicon.svg` is a stand-in)
- [ ] In `script.js`, change `SHOW_PREVIEW_NOTICE = true` to `false`

## Publish with GitHub Pages

A computer is easiest, because the `assets` folder has to be uploaded with its contents.

1. Unzip the download.
2. Sign in at github.com. Select **+**, then **New repository**.
3. Name it `apelu-island-cafe`, choose **Public**, and select **Create repository**.
4. Select **uploading an existing file**.
5. Open the unzipped folder, select everything inside it, and drag it onto the page.
   `index.html` must be at the top level, not inside another folder.
6. Select **Commit changes**.
7. Go to **Settings**, then **Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
8. Wait a few minutes and refresh. The web address appears at the top, in the form
   `https://YOUR-USERNAME.github.io/apelu-island-cafe/`.

To change the site later, open a file on GitHub, select the pencil, edit, and commit.
The live site updates within a few minutes.

## Change the menu

Each item in `menu.html` looks like this:

```html
<li>
  <div class="item-line"><h3><span class="edit-me">Coffee item 1</span></h3><span class="price">$0.00</span></div>
  <p class="item-text">Add a short description.</p>
</li>
```

Replace the name, price and description, and delete ` class="edit-me"` to remove the dashed line:

```html
<li>
  <div class="item-line"><h3><span>YOUR ITEM NAME</span></h3><span class="price">YOUR PRICE</span></div>
  <p class="item-text">YOUR DESCRIPTION</p>
</li>
```

- Add an item: copy a whole `<li>` to `</li>` block and paste it below.
- Remove an item: delete a whole `<li>` to `</li>` block.
- When finished, delete the "This is a sample layout" note near the top.

## Change a photo

1. Make the photo about 1200 pixels wide and save it as a JPG, ideally under 300 KB.
   squoosh.app does this for free.
2. Give it a simple lowercase name with no spaces, such as `iced-latte.jpg`.
3. Upload it to `assets/images`.
4. Find the photo in the HTML:

```html
<figure class="photo" data-sample><img src="https://images.unsplash.com/..." alt="Iced matcha latte" ...></figure>
```

5. Change `src` to your file, change `alt` to describe the photo, and delete `data-sample`:

```html
<figure class="photo"><img src="assets/images/iced-latte.jpg" alt="Iced latte on the counter" ...></figure>
```

Leave the rest of the tag as it is. Photos are cropped to fit automatically.
The three photos at the top of the homepage have no `data-sample`. Delete the
"Sample photos shown." line there instead.

## How the contact form works

GitHub Pages cannot receive form messages by itself. As delivered, the form opens the
visitor's own email app with the message filled in, and the visitor presses send there.
It needs no account, but it does need an email app on the visitor's device.

To have messages sent straight from the page:

1. Create a form with a service such as Formspree (formspree.io), which has a free plan
   with a monthly limit. Use the cafe's email address and confirm it when they write to you.
2. Copy the form address they give you. It looks like `https://formspree.io/f/abcdwxyz`.
3. In `script.js`, paste it between the quotes: `const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";`
4. Send yourself a test message from the live site.

## Change colors

Open `styles.css` and find section 2. Each brand color is listed once.

## Sample photo credits

The sample photos load from Unsplash and are free to use under the Unsplash License.
They do not show Apelu Island Cafe or its products. Photographers: Tabitha Turner,
Sam Hojati, Kavita Joshi Rai, Gaia&Co, Melody Zimmerman, Jennifer Pallian, Mae Mu,
Kitera Dent, Gang Hao, Ruben Ramirez, Eunbee Choi, Ceyda Çiftci, Sonnie Hiles.

If a sample photo cannot load, a leaf pattern appears in its place.
