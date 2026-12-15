# AccoladeVentures – Sri Lanka Expo 2027 · Visitor Feedback Page

Single-page mobile/PC feedback form, same file layout as the Digital Invitation: `index.html` + `assets/`. No installation, no build, no Firebase.
- **Event:** 14–17 January 2027 · BMICH, Colombo

## Publish free (GitHub Pages)
1. Create a repository on GitHub and upload everything in this folder (keep `assets` next to `index.html`).
2. Settings → Pages → Branch: `main` / root → Save.
3. Your link: `https://<your-username>.github.io/<repo-name>/` – share it in WhatsApp, or make it a QR code for the stall.

## Where do responses go?
Every response is emailed automatically to the company the visitor selects (no WhatsApp, no buttons to tap). The list is in the `/* EDIT HERE */` block (`emails`).
- Accolade Engineering → info@accoladeengineering.com · RP Polymers → info@rppolymers.lk · Corefab Industries → info@corefabindustries.lk · FRP Technologies → info@frp.lk · Auto Foam → info@autofoam.lk · All Companies → info@accoladeventures.com
- **One-time activation (free, FormSubmit):** after you publish the page, submit one test feedback for each company. Each of those 6 mailboxes receives an "Activate" email from FormSubmit – open it and click the link once. After that, every response arrives automatically.
- The page must be opened from its published link (GitHub Pages), not by double-clicking the file on a computer.
- The visitor's email is optional; if given, pressing *Reply* answers the visitor directly.

## Before you send it
- **WhatsApp preview picture:** replace `YOUR-LINK` in the `og:image` line near the top of `index.html` with your live address.

## Edit
Everything is in the `/* EDIT HERE */` block: company, event, company list, categories and company emails. Logo: overwrite `assets/accolade-logo.png`.
Winter rain: the page always opens in the icy blue winter theme with falling rain (no buttons or options). To remove it, delete the `/* winter rain */` block at the end of the script and the `body.winter` / `.rn` lines in the style.
Spam protection built in: hidden honeypot field and a 4-second minimum fill time.
