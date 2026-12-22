# Fresh Cane Juicery — Static Website

Static marketing & menu website for **Fresh Cane Juicery** (Oak Park Mall, Overland Park, KS), built with zero-dependency HTML, CSS, and vanilla JavaScript for instant hosting on **GitHub Pages** and custom domain serving via **Squarespace Domains** (`freshcanejuicery.com`).

---

## Project Structure

```text
fcj_website/
├── index.html          # Main landing page, story, location, and Contact Us form
├── css/
│   └── styles.css      # Brand styling (#008743 sugarcane green, responsive layout)
├── js/
│   ├── menu-data.js    # Full static menu data (easy to update prices, items & image paths)
│   └── main.js         # Category filtering, search, mobile nav, and Contact Us form handler
├── assets/
│   └── images/         # Drop local logo, hero banner, and drink photos here
├── CNAME               # GitHub Pages custom domain (freshcanejuicery.com)
└── .nojekyll           # Serves static files directly on GitHub Pages
```

---

## 1. Host on GitHub Pages

1. Create a GitHub repository (for example `fcj_website`) and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Fresh Cane Juicery static website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fcj_website.git
   git push -u origin main
   ```
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Because the `CNAME` file is already in the repo, GitHub Pages will automatically detect `freshcanejuicery.com`.

---

## 2. Connect Your Squarespace Domain (`freshcanejuicery.com`)

1. Sign in to **Squarespace Domains** and open **Domains → `freshcanejuicery.com` → DNS → DNS Settings**.
2. Remove any conflicting default Squarespace parking `A` or `CNAME` records for `@` and `www`.
3. Add the four GitHub Pages **`A` records** for the apex domain (`@`):

   | Host | Type | Data |
   | --- | --- | --- |
   | `@` | `A` | `185.199.108.153` |
   | `@` | `A` | `185.199.109.153` |
   | `@` | `A` | `185.199.110.153` |
   | `@` | `A` | `185.199.111.153` |

4. Add a **`CNAME` record** for `www`:

   | Host | Type | Data |
   | --- | --- | --- |
   | `www` | `CNAME` | `<your-github-username>.github.io` |

5. Save your DNS changes (propagation typically takes 15 minutes to a few hours).
6. Return to GitHub **Settings → Pages** and check **Enforce HTTPS** once the TLS certificate finishes provisioning.

---

## 3. Activate the Contact Us Email Form

The Contact Us form in `index.html` and `js/main.js` is wired to **FormSubmit** (`https://formsubmit.co/ajax/sugarcanejuicery@gmail.com`) so messages email `sugarcanejuicery@gmail.com` directly without a backend server:

1. Once the site is live on `https://freshcanejuicery.com`, submit one test message through the Contact Us form.
2. Check **`sugarcanejuicery@gmail.com`** for FormSubmit's one-time activation email and click **Activate Form**.
3. After activation, every form submission is emailed directly to `sugarcanejuicery@gmail.com` with `Reply-To` set to the visitor's email address.

> **Alternative:** If you prefer **Formspree** or **Web3Forms**, update `CONTACT_ENDPOINT` at the top of `js/main.js`.

---

## 4. Using Local Images (Logo, Banner, Menu Photos)

Currently, the site displays the live images pulled from your DoorDash storefront. To host images directly in this repository:

1. Place your files inside `assets/images/` (e.g. `assets/images/logo.png`, `assets/images/hero.jpg`, `assets/images/classic-cane.jpg`).
2. Update the image paths in `index.html` (logo, favicon, hero banner) and `js/menu-data.js` (menu items).
