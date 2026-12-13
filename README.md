# Don Caleb Legacy — Christmas Greeting 2026

A static, mobile-friendly Christmas greeting page for deployment on Cloudflare Pages.

## Files
- `index.html` — page content and social sharing metadata
- `styles.css` — responsive black-and-gold design
- `script.js` — native share and copy-link actions
- `og-image.png` — 1200×630 social preview image

## Before deployment (important)
In `index.html`, replace every instance of:

`https://YOUR-PROJECT.pages.dev/`

with the final public Cloudflare Pages URL, for example:

`https://your-project.pages.dev/`

Update the same URL in:
- `link rel="canonical"`
- `og:url`
- `og:image` (use the full URL ending in `/og-image.png`)
- `twitter:image`

The social preview requires an absolute, publicly accessible image URL. Do not leave the placeholder in production.

## Deploy to Cloudflare Pages
1. Create a folder/project in Cloudflare Pages.
2. Choose **Direct Upload** (or upload assets).
3. Upload the contents of this folder, not the ZIP file itself if the dashboard asks for site assets.
4. Deploy.
5. Copy the final `*.pages.dev` URL.
6. Replace the placeholder URLs in `index.html`, then upload/deploy again.

No build command is required. No framework or backend is required.

## Test
- Open the deployed URL on a phone.
- Test **Share the Joy** and **Copy greeting link**.
- Send the link to a private Messenger conversation to inspect the preview.
- Social platforms may cache previews. After changing OG metadata, use the platform's link preview debugger/refresh tool if available and allow time for recrawling.

## Privacy and safety
This page does not request accounts, passwords, payment information, or personal details. Sharing is user-initiated. It does not send messages automatically.
