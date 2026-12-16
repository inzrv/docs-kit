# Quick start

## Preview an edit

Open `docs/index.md`, change the introductory paragraph and save.
Keep the browser open to see the change.

## Add a page

Create `docs/notes.md` with a heading and a link back to this guide.

```markdown
# Field notes

See [how to add a page](quick-start.md#add-a-page).
```

Add the following line to the list in `docs/index.md`. Each list item
becomes a card. The link text is the title, and the rest of the line
describes the destination.

```markdown
- [Field notes](notes.md) Record what you learned while testing the preview.
```

If you use a custom sidebar, add `'notes'` to its items in `docs.config.js`
and recreate the preview with
`docker compose up -d --force-recreate --wait docs`.

## Check your links

Run the [production build](reference.md#check-the-handbook) before committing.
A renamed heading can break a link even when the file still exists.
