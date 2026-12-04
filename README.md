# Sreesankar S — Portfolio

A static portfolio (HTML, CSS, vanilla JavaScript). No build step, no dependencies, no paid services, no backend.
Every path is relative, so it works on a GitHub Pages project URL such as `https://sreesankar99.github.io/`.

## Folder structure

```
index.html                 Page structure, SEO and social metadata
assets/
  css/styles.css           Design tokens (colours, fonts) and all styles
  js/data.js               ALL editable content: projects, skills, services, education, contact details
  js/main.js               Rendering, navigation, contact form, hero animation (rarely needs edits)
  images/profile.jpg       Your portrait (replace this one file to change it)
  images/projects/         Project pictures (illustrations now; replace with screenshots)
  resume/Sreesankar_S_Resume.pdf   Resume linked from the site
  favicon.svg
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## Run locally

Option A: double-click `index.html`.
Option B (closer to real hosting): in this folder run `python3 -m http.server 8000`, then open http://localhost:8000.

## Common edits (all in `assets/js/data.js`)

| I want to… | Do this |
|---|---|
| Add a GitHub / Live Demo button | Paste the full `https://…` URL into the project's `github:` or `demo:`. Empty `""` hides the button. |
| Mark a project finished | Change `status: "development"` to `status: "completed"`. |
| Add a project | Copy a whole `{ … }` project block, paste it after the last one, edit the text. |
| Use a real screenshot | Save it in `assets/images/projects/`, set `image:` to its path and update `imageAlt`. |
| Add or remove a skill | Edit the `items` list of its category. |
| Change the resume | Replace `assets/resume/Sreesankar_S_Resume.pdf` (keep the file name) or change `person.resume`. |
| Change the photo | Replace `assets/images/profile.jpg` (portrait, about 4:5, under 150 KB is ideal). |
| Change colours / fonts | Edit the variables at the top of `assets/css/styles.css`. |

## Contact

There is no form (a form needs a paid or third-party backend to be reliable). Instead the Contact section has:
- **Open in email app**: a `mailto:` link that opens a new message to you.
- **Write in Gmail**: opens Gmail's compose window in the browser (works even with no mail app installed).
- **Copy address**, plus direct email, phone, LinkedIn and GitHub links.

To change the address, edit `person.email` in `assets/js/data.js` (and the two fallback links in `index.html`).

## Deploy to GitHub Pages

<<<<<<< HEAD
1. Create a GitHub repository (e.g. `sreesankar99.github.io`) and upload everything in this folder (keep `index.html` at the top level).
=======
1. Create a GitHub repository (e.g. `sreesankar.github.io`) and upload everything in this folder (keep `index.html` at the top level).
>>>>>>> f7d4430 (Add Indian Law RAG project, fix data.js, update README)
   ```
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/sreesankar99/sreesankar99.github.io.git
   git push -u origin main
   ```
2. Repository **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
3. Wait 1–2 minutes. Your site is at `https://sreesankar99.github.io/`.
   (Naming the repo `sreesankar99.github.io` serves it at the root URL instead.)
4. After the first deploy, update `og:image` / `twitter:image` in `index.html` to the full URL, e.g.
   `https://sreesankar99.github.io/assets/images/profile.jpg`, so link previews show your photo.

### Verify the live site
- Photo, three project pictures, and fonts load; no broken images.
- "View Resume" opens the PDF; LinkedIn, GitHub, email and phone links work.
- Hamburger menu works on your phone; no sideways scrolling.
- Press F12 → Console: no red errors.

## Publish an update
Edit the file, then `git add . && git commit -m "Update projects" && git push`. Pages redeploys in about a minute
(hard refresh with Ctrl/Cmd+Shift+R if you still see the old version).

## Troubleshooting: "Failed to load PDF document"

A PDF is a binary file. If it is opened in a text editor, pasted, or saved as text (for example by dragging it into an
editor tab or using "Save as" on its text view), the bytes are changed and the file is permanently corrupted. Browsers then
show "Failed to load PDF document". Fix:

1. Delete the broken `assets/resume/Sreesankar_S_Resume.pdf`.
2. Copy the original PDF in your computer's file explorer (or unzip this project again) into `assets/resume/`. Do not open it in the code editor.
3. Check the file: it should be **4,346 bytes** (not 0 or a few hundred), and the PDF should open by double-clicking it on its own.
4. If the editor's built-in preview still cannot show PDFs, run `python3 -m http.server 8000` in the project folder and open
   http://localhost:8000 in Chrome. Built-in IDE previews often have no PDF viewer; the deployed GitHub Pages site is not affected.
