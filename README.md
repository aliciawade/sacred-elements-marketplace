# Sacred Elements Marketplace

Static website for Sacred Elements Marketplace, one brand in The Love Royalty Brand Enterprize, the portfolio of Loyal Jonez (legal and business name: Alicia L. Wade, sole proprietor, Washington State).

This repository replaces an unpublished IONOS site. There is no previous public site to copy.

Expected GitHub Pages URL after Pages is enabled and `main` is published:

**https://aliciawade.github.io/sacred-elements-marketplace/**

Owned custom domain (DNS still points at IONOS; do not add a `CNAME` file until DNS is ready to change):

**https://sacred-elements-marketplace.com/**

The site uses relative paths so it works on the GitHub Pages project URL and later on the custom domain.

## Legal templates — not legal advice

The Privacy Policy, Terms of Use and Sale, Disclaimer, and Cookies pages are **templates to review with an attorney**. They are not legal advice. Each legal page also carries this notice as an HTML comment at the top of the source.

Replace these clearly marked placeholders before relying on the contact details or sale terms:

- `[BUSINESS CONTACT EMAIL]`
- `[BUSINESS MAILING ADDRESS]`
- Every `[PLACEHOLDER: …]` value in the shipping, returns, and refunds section of the Terms

Do not invent testimonials, statistics, credentials, ingredients, or results. FTC endorsement rules: this site currently has no testimonials or reviews.

## What is on the site

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| Shop | `/shop.html` |
| Product pages | `/products/<slug>.html` |
| Learn | `/learn.html` |
| Free altar guide | `/guide.html` |
| Waitlist | `/waitlist.html` |
| Privacy Policy | `/legal/privacy.html` |
| Terms of Use and Sale | `/legal/terms.html` |
| Disclaimer | `/legal/disclaimer.html` |
| Cookies | `/legal/cookies.html` |

The free PDF lives at `/downloads/07_SacredElements_Safe-and-Sacred-Altar-Guide.pdf` and can be downloaded directly.

## Catalog

Product names, descriptions, formats, tiers, and listed prices come from the owner’s Notion catalog “Sacred Elements — Catalog: Intentional Tools for Practice.” Every listing is a draft concept and is shown as **Coming soon**. There is no active buy button.

Two catalog entries had empty Notion mention titles. Their names are taken from the catalog image captions:

- The Alchemist's Starter Kit
- The Coven Collection ritual tools set

Notion image links are not used. Product art is illustrated SVG placeholders.

## Stripe Payment Links

The owner wants Stripe. Stripe is not connected yet, so no Payment Links exist.

Every buy link lives in **one file**: `js/store-config.js`, keyed by product slug.

Each product currently looks like this:

```js
"hearthlight-ritual-candle": {
  name: "The Hearthlight Ritual Candle",
  price: "$24",
  status: "coming-soon",
  stripePaymentLink: null
}
```

The UI shows a buy button only when **both** of these are true:

1. `stripePaymentLink` is a non-empty URL
2. `status` is `"available"`

Until then, product cards and product pages show **Coming soon** and a **Notify me** link to the waitlist placeholder.

### How to paste in a Stripe Payment Link

1. In the Stripe Dashboard, create a Payment Link for that product.
2. Copy the full URL. It usually starts with `https://buy.stripe.com/`.
3. Open `js/store-config.js`.
4. Find the product slug.
5. Set `stripePaymentLink` to the copied URL, in quotes.
6. Change `status` from `"coming-soon"` to `"available"`.
7. Commit and push to `main`.

Example after a link exists:

```js
"hearthlight-ritual-candle": {
  name: "The Hearthlight Ritual Candle",
  price: "$24",
  status: "available",
  stripePaymentLink: "https://buy.stripe.com/REPLACE_WITH_REAL_LINK"
}
```

Do not put Stripe secret keys, restricted keys, or webhook secrets in this repository. This site has no server code.

Learn-page course links use `learnHub` and `whopStore` in the same config file:

- Learning hub (placeholder until live): `https://learn.witch-ology.com`
- Whop store: `https://whop.com/the-witch-ology-and-alchemy-institution`

## Email signup slot

The free-guide page and the waitlist page each have a marked slot (`SIGNUP_FORM_SLOT`) for a future email form. A form service has not been chosen. The free PDF downloads without signup. A CAN-SPAM consent and unsubscribe note sits next to each slot.

## Cookies and consent

- The site currently sets no non-essential cookies.
- The banner offers Accept and Decline.
- The choice is stored in `localStorage` under `sacred-elements-consent`.
- Future analytics or third-party embeds must load only after Accept, through `SacredElementsConsent.loadIfAccepted()` in `js/consent.js`.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## GitHub Pages deployment

A GitHub Actions workflow is in `.github/workflows/pages.yml`. It publishes the static files when `main` is updated.

**Loyal must enable Pages once** if the API cannot do it (repository admin):

1. Open the repository on GitHub: `aliciawade/sacred-elements-marketplace`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. After the workflow on `main` succeeds, the site is at `https://aliciawade.github.io/sacred-elements-marketplace/`.

Fallback if you prefer branch publishing instead of Actions: **Settings → Pages → Source → Deploy from a branch → `main` → `/` (root)**. This site is plain HTML, so either source works. Use only one source at a time.

`.nojekyll` is included so GitHub does not run Jekyll on the files.

Do **not** add a `CNAME` file yet. DNS for `sacred-elements-marketplace.com` still points at IONOS.

## Custom domain DNS (later)

When you are ready to leave IONOS and point the domain at GitHub Pages:

1. Enable Pages first (see above).
2. In **Settings → Pages → Custom domain**, enter `sacred-elements-marketplace.com` and save. Add the domain in GitHub **before** changing DNS, to reduce takeover risk.
3. At the DNS host, remove the IONOS website records that currently serve the domain.
4. Add the records below.
5. After DNS resolves, turn on **Enforce HTTPS**.

DNS changes can take up to 24 hours.

Use the GitHub Pages default host **`aliciawade.github.io`**. Do **not** include the repository name in the DNS target.

### Apex domain `sacred-elements-marketplace.com`

Create these `A` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

Optional IPv6 `AAAA` records for host `@`:

| Type | Host | Value |
| --- | --- | --- |
| `AAAA` | `@` | `2606:50c0:8000::153` |
| `AAAA` | `@` | `2606:50c0:8001::153` |
| `AAAA` | `@` | `2606:50c0:8002::153` |
| `AAAA` | `@` | `2606:50c0:8003::153` |

If the DNS host supports `ALIAS` or `ANAME` at the apex, you may point `@` to `aliciawade.github.io` instead of the `A` records.

### `www` subdomain

| Type | Host | Value |
| --- | --- | --- |
| `CNAME` | `www` | `aliciawade.github.io` |

GitHub recommends configuring both the apex and `www`. After both resolve, GitHub can redirect between them.

If Pages publishes **with the GitHub Actions workflow**, GitHub’s current documentation says a `CNAME` file is ignored and is not required. The custom domain must still be set in **Settings → Pages**.

Official reference: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## What this site does not do

- No backend
- No Stripe keys
- No analytics or tracking scripts
- No crisis hotline numbers
- No active checkout until Payment Links are added
- No `CNAME` file yet
