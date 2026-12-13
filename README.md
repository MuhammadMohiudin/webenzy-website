# Webenzy website

A static website. No build step and nothing to install.

- `index.html`: page content (all text is here)
- `css/style.css`: design (brand colours and fonts are at the top, in `:root`)
- `js/main.js`: settings at the top (WhatsApp number, form link, social links), plus the menu, FAQ and form
- `assets/`: logo, icons and fonts

To preview, open `index.html` in a browser, or use the Live Server extension in VS Code.

## Settings (top of js/main.js)

- `whatsappNumber`: country code + number, digits only, e.g. `923001234567`. WhatsApp buttons stay hidden until this is set.
- `formEndpoint`: the Google Apps Script web app URL (see below).
- `social`: links to your Instagram, Facebook and LinkedIn pages. Empty ones stay hidden.

## Connect the contact form to Google Sheets

1. Sign in to the Google account that should own the enquiries, and create a new Google Sheet (for example "Webenzy enquiries").
2. In the sheet, open Extensions → Apps Script.
3. Delete the sample code, paste in everything from `webenzy-form-script.gs`, and click Save.
4. In the function menu at the top, choose `setup` and click Run. Allow the permissions Google asks for. If it warns "Google hasn't verified this app", click Advanced → Go to (project name). This is your own script.
5. Click Deploy → New deployment → the gear icon → Web app.
   - Execute as: Me
   - Who has access: Anyone
   Click Deploy and copy the Web app URL.
6. Paste that URL into `formEndpoint` in `js/main.js` and save.
7. Send a test message from the website. A new row should appear in the "Enquiries" tab, and team@webenzy.com should get an email.

If you change the script later, use Deploy → Manage deployments → Edit → Version: New version, so the URL stays the same.
