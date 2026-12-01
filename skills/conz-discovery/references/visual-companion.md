# Visual companion

Use this when seeing the options would change a design discussion. Examples include comparing layouts, mapping an interaction, and tracing an architecture diagram. Ask before starting a browser session, unless the user already requested an interactive preview.

## Create the preview

Create a temporary directory for the session outside the repository by default. Write `screen.html` in that directory. Make it a standalone HTML page with inline styles or diagrams and enough context to compare the options. Buttons can record a selection by using a stable `data-conz-choice` ID.

```html
<h1>Choose the navigation layout</h1>
<button type="button" data-conz-choice="sidebar">Sidebar</button>
<button type="button" data-conz-choice="top-bar">Top bar</button>
```

Use native buttons for keyboard and click support. Render each option with its actual distinguishing elements. Use inline assets or data URLs for the mockup. The page runs with a local content policy and the helper handles interactions.

## Open the session

Resolve `scripts/visual-companion.mjs` relative to the installed `conz-discovery` skill directory. Run the helper with Node.js 22 or later using the host's persistent shell or background job facility. The helper runs in the foreground within that job.

```bash
node "/path/to/conz-discovery/scripts/visual-companion.mjs" start "/path/to/session"
```

Read the startup JSON and share the complete `url` with the user. The link is for their local browser and contains the session key. Updating `screen.html` refreshes the open preview. If Node.js is unavailable or the user's browser cannot reach the loopback address, share a static HTML preview, image, or diagram through the host and collect feedback in chat.

## Read feedback and stop

After the user responds, read `events.jsonl` in the session directory if it exists. For the current options, use the latest relevant selection with the current revision from `/state` or the SHA-256 of `screen.html`. A click is feedback. Apply it according to the user's stated intent and ask only if it leaves a material decision unclear.

Stop the helper when the comparison is done, when switching to the static route, or when the user asks to stop. Use the host's session stop control if the command is unavailable. Keep the preview only when it is useful for the task or the user asks to retain it.

```bash
node "/path/to/conz-discovery/scripts/visual-companion.mjs" stop "/path/to/session"
```
