# T1 Support WFM Scheduler

The schedule tool for the Colombia Tier 1 Support team: chat rotation, gap coverage, and leave substitution.

## 👉 [See the schedule](https://osalcedoenciso.github.io/wfm-schedule/)

The public page is **read-only**. Team members can see this week's rotation and the 10-week calendar, but they can't change anything.

> If the link shows a 404 page, turn on GitHub Pages once: **Settings → Pages → Deploy from a branch → main → / (root) → Save**. The site appears about a minute later.

## How it works

| Where you open it | What you get |
|---|---|
| The public site (`github.io`), or any link ending in `?view=1` | **Read-only.** The Edit button is hidden and nothing can be saved. Everyone sees the published schedule in `schedule.json`. |
| `index.html` opened from a downloaded copy on your computer | **Full editing** with the PIN-protected Edit mode, roster, leaves, and gap coverage. Your edits stay in your own browser. |

## Updating the published schedule (for the supervisor)

1. Open `index.html` from your computer and make your changes in Edit mode.
2. Go to **Roster & Settings → Backup & Data → Export JSON**. This downloads `wfm_schedule_backup.json`.
3. Rename that file to **`schedule.json`**.
4. In this repo, click **Add file → Upload files**, drop in `schedule.json` (it replaces the old one), and commit.
5. Wait about a minute. The public page now shows the new schedule.

Until you upload a `schedule.json`, the public page shows the built-in default schedule, without any leaves or absences you entered.

## Files

- [`index.html`](index.html): the page
- [`styles.css`](styles.css): the look and feel
- [`script.js`](script.js): scheduling, coverage, and leave logic, plus the read-only mode
- `schedule.json`: the published schedule (you add this)

Keep all the files together in the same folder.

> The roster in the page lists team members' names. The repo is public, so anyone can see them.
