# Gaming measurements

Inventory events and replay files. Assess whether sessions can be followed from start to outcome across the selected logs.

In Full analysis choose Game sessions. Use a stable session or match ID, activity dates and fields for start, play, end and outcome. Check rows without mapped events or usable IDs. Count replays as files unless they have been independently decoded and linked. Keep player identities and chat out of the card.

## Local inventory

Open the offline reader in [assets/index.html](../assets/index.html) to answer questions without providing files. For directory analysis from the command line, run the following from the skill folder with Node.js 24. Dependency installation may need network access. The inventory runs locally.

```sh
npm ci --ignore-scripts
node scripts/inventory.mjs gaming /path/to/approved-copy /path/to/separate/inventory.json
```

Choose an existing output directory and a new filename. The default counts files and sizes. Add `--hash` to read file bytes for exact duplicate counts or `--full` for supported archive and document analysis. Use either option only when content access is approved.

Open the inventory under **Inspect files** in the offline reader. Check the selection scope, skipped and unreadable files, partial reads, and the difference between archive members and files on disk. A missing measurement stays unknown. Review the card and save `spec.json` separately from the input folder.

## Synthetic test

The fixture contains four events across two sessions. The second session only starts. Counting event rows as complete sessions would overstate coverage. The [fixture](../assets/examples/files.synthetic.json) maps names to synthetic contents. Byte arrays represent binary markers.
