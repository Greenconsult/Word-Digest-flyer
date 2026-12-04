# LightSpeed of God — Bible Completion Flyer Generator

A free, static GitHub Pages website. Members choose a Bible book, upload a photograph, drag/zoom it within the existing circular frame and download a 1254 × 1254 PNG. Photos stay on members' devices.

## Publish on GitHub Pages

1. Create a **public** GitHub repository, e.g. `lsg-completion-flyer`.
2. Upload **all four** files from this folder to the repository root: `index.html`, `script.js`, `config.js`, `flyer-template.png`.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/(root)`. Save.
5. Once GitHub finishes publishing, visit `https://YOUR-GITHUB-USERNAME.github.io/lsg-completion-flyer/` (replace with your actual username and repository name).

If the repository already exists, replace the old website files with these four new files. Remove `flyer-template.webp` if it was used by the old version: this version uses `flyer-template.png`.

## Add Ruth, Romans or any other completed book

The public list of available books is controlled by **config.js**. No new flyer image is necessary.

1. On GitHub, open `config.js` and click the pencil icon (**Edit this file**).
2. Find `enabledBooks`. Add the new book inside the array, keeping the quotation marks and commas:

```js
window.LSG_CONFIG = {
  enabledBooks: [
    "Esther",
    "Ruth",
    "Romans"
  ],
  defaultBook: "Ruth"
};
```

3. Click **Commit changes**. After GitHub Pages redeploys, members will see the added book in the dropdown.

**Hide a book:** delete that book's line from `enabledBooks`, then commit.

**Choose the first selection:** change `defaultBook` to any name included in `enabledBooks`.

**Note:** GitHub Pages is static hosting. `config.js` is the admin-controlled file in your repository, not a private login/dashboard. Only repository collaborators who can commit changes can control the public book list.

## Design

`flyer-template.png` is based on the supplied blank Esther flyer. The printed ESTHER title has been cleared from the purple banner so the website can place a user-selected book name in the same location. The original marble background, LSG logo, portrait frame, Word Digest message, meeting URL and social handles remain part of the template.

The site works without accounts, backend services, paid hosting or a database. Use a current browser on a phone or computer. The default enabled books are Esther and Ruth.
