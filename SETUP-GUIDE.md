# Make it: No-code content management and live publishing

This version preserves the original design but moves routine content into two editable files:

- `content/site.json`: brand, headings, services, process and contact information
- `content/projects.json`: website and video portfolio items

The included `.pages.yml` turns those files into browser forms inside Pages CMS.

## One-time setup

### 1. Create a GitHub repository

1. Create a free GitHub account.
2. Create a new repository named `make-it-website`.
3. Keep it **public** while learning, or private if your GitHub plan and CMS access support your intended workflow.
4. Choose **Add file → Upload files**.
5. Upload the **contents** of this folder, including `.pages.yml`.
6. Commit the upload to the `main` branch.

Important: hidden files such as `.pages.yml` must be included. On macOS, press `Command + Shift + .` in Finder to show hidden files.

### 2. Connect Pages CMS

1. Open `app.pagescms.org`.
2. Sign in with GitHub.
3. Authorise the repository.
4. Select `make-it-website` and the `main` branch.
5. You will see:
   - **Website Content**
   - **Portfolio Projects**
   - **Images**
   - **Videos**

### 3. Publish free with Cloudflare Pages

1. Create a free Cloudflare account.
2. Open **Workers & Pages**.
3. Choose **Create → Pages → Import an existing Git repository**.
4. Connect GitHub and select `make-it-website`.
5. Use:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: leave blank
   - Build output directory: `/`
6. Deploy.
7. Cloudflare provides a free address such as `make-it-website.pages.dev`.

## Daily editing

### Change website text, email or services

1. Open Pages CMS.
2. Select **Website Content**.
3. Edit the relevant fields.
4. Click **Save**.
5. Pages CMS commits the change to GitHub.
6. Cloudflare automatically publishes the updated website.

### Add a website project

1. Open **Portfolio Projects**.
2. Add a new item.
3. Choose `Website`.
4. Enter the title and category.
5. Upload a thumbnail.
6. Paste the live/demo link.
7. Enter a display order.
8. Turn on **Show on website**.
9. Save.

### Add a promotional video

1. Add a new portfolio item.
2. Choose `Promotional video`.
3. Upload a thumbnail.
4. Either upload a small MP4 under **Uploaded video**, or paste a YouTube/Vimeo link.
5. Turn on **Show on website**.
6. Save.

For large videos, use YouTube or Vimeo rather than storing the file in GitHub.

## What is no-code editable

- Website name and logo
- Main headline and descriptions
- Buttons and section labels
- Services and process steps
- Business email and form options
- Portfolio projects
- Project ordering and visibility
- Project thumbnails, demo links and videos

## What still needs an AI/code edit

- A completely new layout
- New animation behaviour
- A pricing calculator
- Login, payments or customer dashboard
- A new type of interactive component

For those changes, keep GitHub as the master copy and ask an AI coding tool to modify the repository. Cloudflare will publish the committed change automatically.

## Preview on your Mac

Because this version reads JSON content files, do not rely on double-clicking `index.html` after editing JSON.

Open Terminal in the folder and run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```
