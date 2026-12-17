# Gaming partner guide

Inventory events and replay files. Assess whether sessions can be followed from start to outcome across the selected logs.

## Prepare your card

1. Download the [Draems offline edition](https://github.com/Draems-technologies/draems-gaming-data-card/releases/latest/download/draems-gaming.zip) and extract it. Open **index.html** in a recent desktop browser. The agent package also contains this page under **assets**.
2. Answer the questions or use **Inspect files** on a folder you are authorised to review. Describe whether the selection is complete, representative or a small example.
3. Start with file counts and sizes. Choose **Exact duplicates** to compare file hashes or **Full analysis** to inspect supported formats and expand archives. Skip these options when only metadata is approved.
4. Review the measurements and any coverage warnings. Save your draft to resume later. Export the reviewed **spec.json** and keep your working files separate.

## Review gaming coverage

In Full analysis choose Game sessions. Use a stable session or match ID, activity dates and fields for start, play, end and outcome. Check rows without mapped events or usable IDs. Count replays as files unless they have been independently decoded and linked. Keep player identities and chat out of the card.

## Use a saved specification

In [Draems](https://draems.io/login), open the appropriate deal and choose **Archive**. Select **Gaming**, then **Create a Data Card**. Open your measured specification, check the totals and confirm the answers you wish to save. Keep raw exports, local caches and file listings private.

For command-line use and a synthetic example, see the [measurement guide](../skills/draems-gaming-data-card/references/measurements.md).
