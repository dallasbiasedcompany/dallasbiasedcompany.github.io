---
title: LIBRN user guide
permalink: /LIBRN/help/en/
lang: en
---

# LIBRN user guide

**Windows 1.0.0 Preview 3 · December 23, 2026** · [한국어](/LIBRN/help/)

## Getting started

Download the Windows x64 ZIP from [official releases](https://github.com/dallasbiasedcompany/LIBRN-Releases/releases). Extract everything into a writable folder. Keep the DLLs and the licenses and qpdf folders next to LIBRN.exe. Run LIBRN.exe. If upgrading from Preview 2 or earlier, extract Preview 3 into a new folder.

## Edit a collection

1. Drag files or folders into the list, or use the toolbar. Open NAS files through an SMB share mounted in Windows.
2. Click a column heading to sort, right-click it to show columns and drag it to reorder. Double-click a cell or press Enter to edit. Select several books to apply a common value in the details pane.
3. For an extra volume after 18, enter 18.5 and 19 manually, then drag the fill handle from 19. Delete clears selected cells. On rows selected using checkboxes or row numbers it removes books from the list only.
4. Combine filename parsing, search and replace and tags in Edit rules. For example, `<seriesname>\<authors> - <title>.<ext>` places renamed files in a series folder. Review pending changes in orange before saving.

## Lookups and CSV

Choose one provider in Tools. Open Library needs no key. Configure a separate API key for the National Library of Korea. Editing a current value inside the search window changes the query only. Use the arrows to compare editions and clear checkboxes for fields you want to keep. Check ISBN supplements before applying results.

CSV import matches open books by absolute or relative paths. Empty cells clear existing values unless you choose to ignore them. Exported files can contain personal paths.

## Licensing and saving

Request a license or enter your key in **Help → About LIBRN**. When changing computers, try activation on the new device. If the limit is reached, match the request number on the old device, confirm approval and activate again on the new one. Certificate times are shown in UTC.

Listing, editing and preview are available before registration. Saving, force saving, saving copies and applying file changes from history require valid device registration.

- Ctrl+S saves all changes. The context menu saves selected changes. Force save rewrites every selected book.
- Books being saved are locked. Queued books remain editable. The × in the queue cancels the reservation and keeps your edits.
- Use Tools to undo saved changes in reverse order. External modifications and deletions may prevent recovery. Keep independent backups of important books.

## Update

Finish edits and queued saves first. Use **Help → Check for updates → Install update**. LIBRN checks the package digest and publisher signature before installation and restarts afterward. If verification fails, installation stops. For support, provide the version and error message. Omit license keys and book files.

[Privacy policy](/LIBRN/privacy/en/) · [Terms of service](/LIBRN/terms/en/)


DALLA'S BIASED COMPANY · [dallasbiasedcompany@gmail.com](mailto:dallasbiasedcompany@gmail.com)
