# AISA – AI Solutions & Automation website

The website for **aisolutionsandautomation.com**, built with plain **HTML, CSS and JavaScript**. There is nothing to install, no build step and no server code: upload the files and the site works. After each change GitHub refreshes the sitemap by itself.

- **Pages:** Home, Blog and Contact Us, plus blog articles and four legal pages
- **Hosting:** free on GitHub Pages with your own domain (or any static host)
- **Forms:** contact form and newsletter sign-up are sent with Web3Forms (free plan)
- **Articles:** one HTML file per article plus one line-by-line list that powers the blog

---

## Contents

1. [What's in the folder](#1-whats-in-the-folder)
2. [Preview the site on your computer](#2-preview-the-site-on-your-computer)
3. [Connect the forms (Web3Forms)](#3-connect-the-forms-web3forms)
4. [Adding a new article](#4-adding-a-new-article)
5. [Publish on GitHub Pages with your domain](#5-publish-on-github-pages-with-your-domain)
6. [Google Search Console and Google Analytics 4](#6-google-search-console-and-google-analytics-4)
7. [Before you launch: checklist](#7-before-you-launch-checklist)
8. [Editing text, menus, colours and the legal pages](#8-editing-text-menus-colours-and-the-legal-pages)
9. [SEO features](#9-seo-features)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. What's in the folder

```
index.html                    Home page
blog/index.html               Blog page (address: /blog/)
blog/<article-name>.html      One file per article
contact/index.html            Contact Us page (address: /contact/)
privacy-policy.html           Legal pages (placeholders until you add your policies)
terms-and-conditions.html
disclaimer.html
cookie-policy.html
404.html                      "Page not found" page
_templates/article-template.html   Copy this to write a new article
assets/css/style.css          All the styling (colours and fonts at the top)
assets/js/config.js           Settings: form key, Google Analytics, categories
assets/js/articles.js         The list of articles used by the blog and home page
assets/js/main.js             Menu, blog search and filters, forms (no need to edit)
assets/brand/                 AISA logo files from the logo kit (unchanged)
assets/images/                Social sharing image, and a folder for article images
favicon.ico, favicon.svg, apple-touch-icon.png   Icons from the logo kit
sitemap.xml, robots.txt       For search engines (the sitemap is generated, don't edit it)
_scripts/, .github/           Update the sitemap and article links after every change
CNAME                         Tells GitHub Pages your domain name
```

**The logo** is the finalised AISA logo kit, unchanged: the compact lockup (symbol + AISA) in the header and mobile menu, the reversed lockup in the footer, and the kit's favicon and app icon.

**Fonts:** Manrope (headings) and DM Sans (body text), loaded from Google Fonts.

---

## 2. Preview the site on your computer

All links and file paths are relative (for example `blog/` or `../assets/css/style.css`), so you can simply **double-click `index.html`** and the site opens with full styling. The same files also work on your own domain and on a `username.github.io/repo-name/` address.

**Rule for new files:** never start a link or image path with `/`. In an article (inside `blog/`), go up one folder with `../`, for example `../assets/images/articles/my-image.jpg`.

**Optional, closer to the live site: Visual Studio Code + Live Server**
1. Install [Visual Studio Code](https://code.visualstudio.com) (free).
2. In VS Code, open **Extensions** (the squares icon), search **Live Server** (by Ritwick Dey) and install it.
3. **File → Open Folder…** and choose the `aisa-website` folder.
4. Click **Go Live** in the bottom-right corner. The site opens at `http://127.0.0.1:5500`.

**Alternative, if you have Python installed:** open a terminal in the folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

---

## 3. Connect the forms (Web3Forms)

Static websites can't send email themselves, so the contact form and newsletter use [Web3Forms](https://web3forms.com). It has a free plan (check their site for current limits).

1. Go to [web3forms.com](https://web3forms.com), enter the email address that should receive messages, and create an **Access Key**. They email it to you.
2. Open `assets/js/config.js` and paste the key between the quotes:
   ```js
   web3formsAccessKey: "your-access-key-here",
   ```
   The Access Key is designed to be public, so it's fine for it to be in your website files.
3. Save, publish, and send yourself a test message from `/contact/` and a test newsletter sign-up.

**What visitors see:**
- Missing or invalid fields: a clear error under each field. Nothing is sent.
- Key not added yet: "Our contact form isn't connected yet, so your message was not sent." (newsletter: "…your email was not saved").
- Web3Forms refuses the message or can't be reached: an error saying it was not sent.
- **Only** when Web3Forms confirms it received the message: "Thank you. Your message has been sent." (newsletter: "Thanks for subscribing. We've received your email address.")

**About the newsletter:** each sign-up arrives in your inbox as an email ("New newsletter subscriber"). That's enough to start collecting subscribers. When you're ready to send newsletters, create a free account with a newsletter service (for example Brevo, MailerLite or Kit) and import the addresses. Later you can replace the newsletter forms with that service's own embedded form. For visitors in the UK/EU, use the newsletter service's double opt-in (a confirmation email).

Spam protection: a hidden "honeypot" field stops most bots. Web3Forms also offers extra spam protection options in its dashboard.

---

## 4. Adding a new article

An article needs two small steps. Always use the same **article name** (lowercase words joined by hyphens), e.g. `chatgpt-vs-claude-for-writing`.

### Step 1: Create the article page
1. Copy `_templates/article-template.html` into the `blog/` folder and rename it to `blog/chatgpt-vs-claude-for-writing.html`.
2. Open it and change every place marked `EDIT`:
   - `<title>`, `og:title` and `twitter:title`: the article title
   - `description`, `og:description` and `twitter:description`: 1–2 sentences (about 150–160 characters)
   - `canonical` and `og:url`: `https://aisolutionsandautomation.com/blog/chatgpt-vs-claude-for-writing.html`
   - `article:published_time` (date as `YYYY-MM-DD`), `article:section` (category name) and `author`
   - **Delete** the line `<meta name="robots" content="noindex, follow">` (it only keeps the template itself out of Google)
   - `data-slug="..."`: the article name
   - In the page header: the breadcrumb, the category link and name, the `<h1>` title, the short description, author, date and reading time
   - The article text inside `<div class="article-body">`. Use `<h2>` for main sections (they also build the "On this page" list), `<h3>` for smaller headings, `<p>` for paragraphs and `<ul><li>` for lists.
   - The topic tags and the "More in …" link at the bottom

Tip: write the article in any editor first, then paste it in. Free tools such as [Dillinger](https://dillinger.io) or [StackEdit](https://stackedit.io) let you write in simple Markdown and copy the HTML.

### Step 2: Add it to the article list
Open `assets/js/articles.js`, copy one entry (from `{` to `},`) and change the values:

```js
  {
    slug: "chatgpt-vs-claude-for-writing",
    title: "ChatGPT vs Claude for Writing: What We Found",
    description: "One or two sentences shown on the article card.",
    category: "ai-tools-reviews",
    date: "2026-12-20",
    readingTime: 7,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["chatgpt", "claude", "writing"],
    sample: false,
  },
```

The blog, the home page "Latest Insights" and the "Keep reading" section update automatically. Articles are always shown **newest first** by `date`, and each appears in its category section.

**Categories** (use exactly one of these slugs): `ai-news-trends`, `ai-tools-reviews`, `business-automation`, `ai-for-marketing`, `productivity-workflows`, `ai-guides-tutorials`.

**Images (optional):** put a 1600×900 px JPG or WebP in `assets/images/articles/` and set `image: "assets/images/articles/my-image.jpg"` (no `/` at the start) and a short `imageAlt` description. Without an image, a branded cover for the category is shown, so you never need stock photos. To use it for social sharing too, change `og:image` and `twitter:image` in the article's `<head>`.

### The sitemap updates itself
A minute or two after you publish a change, GitHub rebuilds `sitemap.xml` (with the date each page last changed) and the article links in the blog and home page. The run is listed in the repository's **Actions** tab as "Update sitemap". A yellow warning there means a page needs attention, for example an article that still has its `noindex` line.

### Sample articles
The six articles in `blog/` are **samples** (`sample: true`). They show how the blog looks, contain no invented statistics or testing claims, are hidden from Google (`noindex`) and aren't in the sitemap. Each shows a yellow "Sample article" notice. Before launch, delete them (the `.html` files and their entries in `articles.js`) or rewrite them properly (remove the notice and the `noindex` line, and set `sample: false`). They then join the sitemap automatically.

---

## 5. Publish on GitHub Pages with your domain

GitHub Pages hosts static websites for free.

1. Create a free [GitHub](https://github.com) account.
2. Create a **new repository** (for example `aisa-website`). GitHub Pages on a free account needs the repository to be **public**. (Your site is public anyway; never put passwords or private files in it.)
3. On the repository page click **Add file → Upload files**, drag in **everything inside** the `aisa-website` folder (not the folder itself), and click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and **Save**.
5. Under **Custom domain**, enter `aisolutionsandautomation.com` and save. (The `CNAME` file already contains it.)
6. At your domain registrar, add the DNS records GitHub shows in its guide ["Managing a custom domain for your GitHub Pages site"](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site): `A` records for the root domain pointing to GitHub's IP addresses, and a `CNAME` record for `www` pointing to `<your-username>.github.io`. Follow the current values on that page.
7. When the domain check passes (minutes to a day or two), tick **Enforce HTTPS**.

**Updating the site later:** upload the changed files the same way (or edit a file directly on GitHub with the pencil icon). The live site updates in about a minute.

**Before your own domain works:** the site is at `https://<your-username>.github.io/<repo-name>/` and works fully there too, because all paths are relative.

**Other hosts:** Netlify, Cloudflare Pages or any ordinary web hosting also work. Upload the folder contents to the site's root (often `public_html`). The `CNAME` file is only used by GitHub Pages.

---

## 6. Google Search Console and Google Analytics 4

**Search Console** (free, strongly recommended):
1. In [Google Search Console](https://search.google.com/search-console) add a **Domain** property for `aisolutionsandautomation.com` and verify it with the DNS record Google gives you.
2. Under **Sitemaps**, submit `sitemap.xml`.

**Google Analytics 4** (optional):
1. Create a GA4 property and a Web data stream for your domain and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Paste it into `googleAnalyticsId` in `assets/js/config.js`.
3. If you have visitors from the UK/EU, add a cookie consent banner first (for example a Google-certified consent management platform). AdSense will need one for those regions too.

---

## 7. Before you launch: checklist

- [ ] Replace or delete the six sample articles
- [ ] Write the Privacy Policy, Terms & Conditions, Disclaimer and Cookie Policy (AdSense requires a privacy policy; see section 8)
- [ ] Add your Web3Forms key and test both forms on the live site
- [ ] Publish on GitHub Pages and connect your domain with HTTPS
- [ ] Verify the site in Google Search Console and submit the sitemap
- [ ] Only switch on Google Analytics once you have a cookie consent banner (if you have UK/EU visitors)

---

## 8. Editing text, menus, colours and the legal pages

| To change… | Edit |
|---|---|
| Home page text | `index.html` (each section is labelled, e.g. `<!-- ===== 4. BUSINESS SOLUTIONS ===== -->`) |
| Blog page heading | `blog/index.html` |
| Contact page text | `contact/index.html` |
| Colours, fonts, spacing | the top of `assets/css/style.css` (`:root` section) |
| Category names, descriptions and order | `categories` in `assets/js/config.js`, plus the filter buttons in `blog/index.html` and the chips in `index.html` |
| How many articles each part of the blog shows | the top of section 3 in `assets/js/main.js` |
| Social sharing image | `assets/images/og-default.png` (1200×630) |

**Header and footer:** they're repeated at the top and bottom of every HTML file (marked `HEADER` and `FOOTER`). If you change a menu link, use your editor's **Find in Folder / Replace in Files** (VS Code: `Ctrl+Shift+H` / `Cmd+Shift+H`) to change it in every file at once.

**Legal pages:** `privacy-policy.html`, `terms-and-conditions.html`, `disclaimer.html` and `cookie-policy.html` currently say the page is being finalised. To publish a policy:
1. Replace the `<div class="legal-box">…</div>` block with your text (use `<h2>`, `<p>` and `<ul>`; you can wrap it in `<div class="article-body">` for the article styling).
2. Delete the line `<meta name="robots" content="noindex, follow">`.
The page then joins the sitemap automatically.

Have your policies checked for the countries you serve.

**Brand colours** (from the logo kit): royal `#1B3B8F`, deep royal `#14296A`, ocean `#1F86D1`, ocean on dark `#5CB6F0`, plus deep navy `#0A1430` and light blue-grey backgrounds.

---

## 9. SEO features

- Unique title, meta description and canonical address on every page
- Open Graph and X/Twitter card tags for link previews
- Structured data for Google: Organization and WebSite (home), BreadcrumbList (inner pages), BlogPosting (articles, added by `main.js`)
- `sitemap.xml` with only real, indexable pages and their last-changed dates, rebuilt automatically, and `robots.txt`
- One address per page: links use `/blog/`, never `/blog/index.html`
- One `<h1>` per page and a logical heading order; semantic HTML and accessible menus and forms
- Sample articles, the article template and the placeholder legal pages are kept out of Google with `noindex`
- Custom 404 page (GitHub Pages serves `404.html` automatically)
- Fast and light: no frameworks, one CSS file and one small script

The designed article cards on the blog and home page are added by JavaScript from `articles.js`. The same links are also written into the HTML, so search engines and AI crawlers that don't run JavaScript can still reach every article.

---

## 10. Troubleshooting

- **The site has no styling or the logo is broken:** a link or file path probably starts with `/`. Remove the leading `/` (use `../` inside `blog/` and `contact/`). Also check that the `assets` folder was uploaded with its subfolders.
- **A new article doesn't appear on the blog:** check its entry in `articles.js` (commas between entries, quotes around text) and that `category` is one of the six slugs exactly. In the browser, press `F12` → **Console** to see any error.
- **The article page has no cover or "Keep reading":** the `data-slug` in the article file must match its `slug` in `articles.js`.
- **The contact form says it isn't connected:** add your key to `assets/js/config.js` and publish the change.
- **Changes don't show on the live site:** wait a minute, then refresh with `Ctrl+F5` (`Cmd+Shift+R` on Mac).
