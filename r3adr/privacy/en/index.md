---
title: R3ADR Privacy Policy
permalink: /r3adr/privacy/en/
lang: en
---

# R3ADR Privacy Policy

[한국어](/r3adr/privacy/) · **English** · [Terms of Service](/r3adr/terms/en/)

**Developer** DALLA'S BIASED COMPANY  
**Privacy contact** dallasbiasedcompany@gmail.com  
**Effective date** December 13, 2026

R3ADR is an Android app for organizing and reading ebooks you already have. You can read books stored on your device without creating a separate R3ADR account. This policy explains how R3ADR handles information when you use the library, remote storage, reading progress sync, ads, and purchases.

## 1. Local and remote storage

R3ADR accesses the folders you select and authorize through Android's folder picker. It uses this access to display books and to open, download, move, or delete files at your request. The app stores your library index, cover images, reading positions, completion records, favorites, and app and per-book settings on your device to provide these features.

When you add remote storage, R3ADR stores connection details such as the server address and account name on your device. It encrypts stored credentials, including passwords, authentication keys, and SSH private keys, using a key managed by Android Keystore. The app sends requests to the server you specify to list, open, or download files. The server operator's policies govern its access logs and data handling.

## 2. Reading progress sync with Google Drive

Sync starts when you connect a Google Account and grant access. R3ADR uses your Google Account email address and account identifier to identify the connected account. Its Drive access is limited to R3ADR's dedicated app data folder in your Google Drive. [About the Google Drive app data folder](https://developers.google.com/workspace/drive/api/guides/appdata)

Sync covers **reading records for books stored on your device**. R3ADR transfers a SHA-256 hash to match identical files, the reading position and progress, completion status, the time the record was saved, and an identifier for the app installation that created the record. Transfers are limited to these fields. Book files, favorites, app settings, and per-book reading settings are outside the scope of sync.

R3ADR uses one sync file per Google Account. When updating it, the app removes records with no reading activity in the past 365 days and keeps records for up to 10,000 books, starting with the most recent. R3ADR uses information obtained through Google APIs to connect your account and sync your reading records. [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)

## 3. Ads and the ad removal purchase

Versions that display ads use Google AdMob. Google may process approximate location inferred from your IP address, device identifiers such as the advertising ID, app and ad interactions, and performance and error diagnostics for ad delivery, measurement, and fraud prevention. Where applicable, you can manage your choices through the in-app consent message and under **App settings → General → Ad privacy options**. [How Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites?hl=en)

Google Play processes ad removal purchases. R3ADR uses the product ID, purchase status, and purchase verification information returned by Google Play to confirm or restore ad removal. The app stores the last confirmed ad removal status on your device. Google Play manages card details and payment methods. [Google Privacy Policy](https://policies.google.com/privacy?hl=en)

## 4. Retention, deletion, and your rights

- **Delete Drive sync records.** Go to **App settings → General → Edit sync account → Delete all sync history** to delete the R3ADR sync records for all devices in the connected Google Account. Your books and reading records stored on your device are kept.
- **Stop syncing.** Select **Disconnect** from the same menu to stop syncing from this device. Use **Delete all sync history** to remove records already stored in Drive.
- **Delete data stored on your device.** Clear R3ADR's app storage in Android settings to remove app settings, storage registrations, reading records, and cached data. You can manage the books saved in your selected folders directly in those folders.
- **Contact us and exercise your rights.** You or your legal representative can use the email address above to request access, correction, deletion, or restriction of processing. If you contact us, we use your reply address and the contents of your message to respond and follow up. We keep inquiry records for **One year after the inquiry is resolved** and then delete them. If the law requires us to retain them, we keep them for the applicable period.

## 5. This website and changes to this policy

This page is hosted on GitHub Pages. GitHub logs and stores visitors' IP addresses for security purposes. [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)

When our data handling practices change, we will publish the changes and their effective date on this page.
