# ARMAN APP STORE

Responsive website + installable PWA for distributing Android apps. Pure HTML/CSS/JS, no build step.
Site: https://arman3766.github.io/ARMAN-APP-STORE/

## Deploy (GitHub Pages)
1. Upload ALL files (flat, no folders) here: https://github.com/ARMAN3766/ARMAN-APP-STORE/upload/main
2. Settings > Pages: https://github.com/ARMAN3766/ARMAN-APP-STORE/settings/pages -> Source: Deploy from a branch, Branch: main, Folder: / (root).
3. Wait 1-2 minutes, then open the site URL above.

## Add / update an app
1. Open `admin.html` on the site (Publish Tool), fill the form, tap "Prepare publish package".
2. Create the release with the prefilled button and attach the APK with the exact filename shown.
3. Upload the icon/screenshots: https://github.com/ARMAN3766/ARMAN-APP-STORE/upload/main
4. Paste the JSON entry into apps.json: https://github.com/ARMAN3766/ARMAN-APP-STORE/edit/main/apps.json (inside the `"apps": [ ... ]` list, separated by a comma; replace the old entry when updating).

## Notes
- GitHub Pages is static: the Publish Tool only prepares text and links. No token or secret is stored anywhere.
- When you change site files, change `VERSION` in `sw.js` so users see the "Update now" banner.
- Replace the sample screenshots (`video-downloader-shot*.svg`) with real ones; fill in the real version and file size in apps.json.
