# ከውጭ የሚገኝ ገቢ — Website

A responsive Amharic landing page for the ebook, priced at 299 ETB.

## Files
- `index.html` — page structure and Amharic copy
- `styles.css` — responsive design
- `script.js` — small navigation enhancement

## Preview locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a new public repository on GitHub (for example, `freelancer-income-ebook`).
2. Upload all three website files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The URL will appear in Settings → Pages.

## Chapa integration — not enabled yet
The checkout buttons are disabled intentionally. GitHub Pages is static hosting and must not contain Chapa secret keys.
Before accepting payments:
1. Have the parent/guardian manage the merchant account and complete Chapa's eligibility/KYC requirements. Do not bypass age or identity checks.
2. Set up a secure backend (for example, a Cloudflare Worker) with secret keys stored as server-side environment secrets.
3. Backend creates a Chapa checkout session for exactly 299 ETB and a unique transaction reference.
4. Backend verifies the transaction with Chapa before marking an order paid.
5. Deliver the PDF only after successful server-side verification. Never trust only the browser redirect or a user-submitted success message.

No real payment processing or automatic ebook delivery is included in this static starter.
