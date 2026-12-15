# T1 Support WFM Scheduler

A standalone, browser-based workforce management tool for the Colombia Tier 1 Support team. It handles the chat rotation schedule, gap coverage, and leave substitution. No server, build step, or installs.

## Files

- `index.html` — open this in your browser
- `styles.css` — styling
- `script.js` — scheduling, coverage, and substitution logic

Keep all three files in the same folder; the HTML loads the other two by relative path.

## How to run

Open `index.html` directly in a browser. For a local server instead:

```bash
python3 -m http.server 8080
```

## Notes

Data is stored in your browser, so it stays on your machine.
