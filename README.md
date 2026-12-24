<p align="center">
  <img src="src/assets/images/sheetmailer-logo.png" alt="SheetMailer Logo" width="280">
</p>

<h1 align="center">SheetMailer</h1>

<p align="center">
  <strong>Personalized Mass Email &amp; Automation for Google Sheets™ &amp; Gmail™</strong>
</p>

<p align="center">
  A privacy-first Google Workspace Add-on that turns your Google Sheets spreadsheet into a personalized email outreach and campaign studio—without leaving your sheet.
</p>

---

## Overview

**SheetMailer** is a Google Workspace Add-on developed by **Olawale Alade** that connects your Google Sheets data directly to Gmail. Compose rich or custom HTML emails, personalize every message using spreadsheet column variables (such as `{{Full Name}}` and `{{Company}}`), schedule multi-slot campaigns or recurring Autopilot runs, and track opens right inside your spreadsheet.

This repository hosts the official SheetMailer product website and required Google Workspace Marketplace legal documentation deployed via **GitHub Pages**.

---

## Key Features

- **Compose View & Developer Mode (HTML):** Write emails with a rich formatting toolbar or paste full custom HTML templates for complete design control.
- **Dynamic Spreadsheet Variables:** Automatically detect Row 1 column headers (such as `{{Full Name}}`) or create new variables on the fly.
- **Saved Message Library:** Save, reuse, and manage your email templates directly inside your spreadsheet without external accounts.
- **Smart Scheduling & Autopilot:** Schedule multi-slot sending times or run Autopilot on specific days of the week with daily sending caps that respect your Google account's daily quota.
- **Open Tracking & Unsubscribe Support:** Monitor email open counts directly inside your Google Sheet and include easy opt-out links to stay compliant with anti-spam standards (CAN-SPAM, GDPR, and NDPR).

---

## Privacy-First Architecture & Permissions

Your data never leaves Google Workspace. All recipient lists, message templates, and campaign settings remain stored inside your own Google Spreadsheet and Google Apps Script Document Properties—never on an external database.

| Scope / Permission | Purpose |
| :--- | :--- |
| `spreadsheets` | Read recipient email addresses and personalization variables from your active sheet, and write delivery status (`Sent`/`Failed`) and open-tracking metrics back into the sheet. |
| `gmail.send` / `script.send_mail` | Send emails that you compose, schedule, or trigger from your Google Sheet using your connected Google account. |
| `script.container.ui` / `script.scriptapp` | Display the SheetMailer Campaign Studio sidebar inside Google Sheets and execute user-configured scheduled or Autopilot sending triggers. |

SheetMailer adheres strictly to the **Google API Services User Data Policy**, including the **Limited Use** requirements. Google user data is never sold, transferred to third parties, or used for advertising.

---

## Brand Identity & Color Palette

All styling lives in [`src/css/styles.css`](src/css/styles.css) using CSS custom properties aligned with the SheetMailer logo:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--brand-navy` | `#1F2B3F` | `"Sheet"` wordmark, primary headings, dark banners |
| `--brand-navy-mid` | `#243C60` | Logo outline tone, secondary navy accents |
| `--brand-teal` | `#148F86` | `"Mailer"` wordmark, primary buttons, links, active accents |
| `--brand-teal-hover` | `#0F766E` | Hover states and high-contrast teal badges |
| `--brand-emerald` | `#18B080` | Envelope highlight tone, secondary feature accents |
| `--brand-teal-tint` | `#F0FDFA` | Soft tinted surfaces, pills, callout boxes |

---

## Repository Structure

```text
sheetmailer/
├── .github/
│   └── workflows/
│       └── pages.yml                    # GitHub Pages automated deployment workflow
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   ├── apple-touch-icon.png     # 180x180 Apple touch icon
│   │   │   ├── favicon-16x16.png        # 16x16 PNG favicon
│   │   │   └── favicon-32x32.png        # 32x32 PNG favicon
│   │   └── images/
│   │       ├── sheetmailer-icon.png     # Cropped logo mark for navbar & banners
│   │       └── sheetmailer-logo.png     # Full SheetMailer logo with wordmark
│   ├── css/
│   │   └── styles.css                   # Unified brand stylesheet & responsive floating navbar
│   └── js/
│       └── main.js                      # Mobile hamburger menu & Gmail support form handler
├── .nojekyll                            # Serves static files directly on GitHub Pages
├── favicon.ico                          # Multi-size browser favicon (16/32/48px)
├── google35628d9d70d3847d.html          # Google site verification file (do not modify)
├── index.html                           # SheetMailer landing page
├── privacy-policy.html                  # Privacy Policy (Google API Limited Use compliant)
├── support.html                         # Dedicated Support request form connected to Gmail
├── terms-of-service.html                # Terms of Service & anti-spam compliance
└── README.md                            # Project documentation
```

> **Note:** `google35628d9d70d3847d.html` is required for Google domain/property verification and must remain untouched in the repository root.

---

## Pages & Deployment

The site is pure static HTML, CSS, and lightweight vanilla JavaScript with no build step required. Pushing to the `main` branch automatically publishes the repository root via [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

- **Home:** [`index.html`](index.html)
- **Support:** [`support.html`](support.html) (delivers submissions directly to `olawalealade7@gmail.com` via FormSubmit, with one-time Gmail activation on first submission)
- **Privacy Policy:** [`privacy-policy.html`](privacy-policy.html)
- **Terms of Service:** [`terms-of-service.html`](terms-of-service.html)

---

## Support & Contact

- **Developer:** Olawale Alade
- **Email:** [olawalealade7@gmail.com](mailto:olawalealade7@gmail.com)

---

&copy; 2026 SheetMailer. All rights reserved.