# AgroDrone Pro — Website

Plain HTML/CSS/JS, no framework.

## Structure
```
index.html
css/style.css
js/script.js
images/              ← photos referenced by index.html go here
download-images.sh   ← one-time script to fetch them
```

## One-time setup: get the images

The `images/` folder is empty in this zip. Run the download script once
(needs `curl` and an internet connection):

```bash
bash download-images.sh
```

This pulls in the exact photos the page expects, with these filenames:

- `field-aerial-south-africa.jpg` — aerial crop fields, Zithulele, South Africa
- `drone-scanning-field.jpg` — drone flying a scan pass over a field
- `drone-closeup.jpg` — close-up of a quadcopter
- `field-rows-aerial.jpg` — aerial view of cultivated field rows
- `team-1-amara-nwosu.jpg` … `team-6-kwame-boateng.jpg` — team portraits

If you'd rather use your own photos, just save them into `images/` under
those same filenames (or edit the `src` paths in `index.html`).

## Running the site

Just open `index.html` in a browser — no build step, no server required.
