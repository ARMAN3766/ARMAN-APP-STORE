# ARMAN APP STORE

## Upload
Extract this ZIP on your phone. Upload every file directly to the root of the `ARMAN-APP-STORE` repository (do not upload the ZIP itself):
- index.html
- apps.json
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png
- video.png

## GitHub Pages
Repository → Settings → Pages → Build and deployment:
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/(root)`
- Save

Site URL:
https://arman3766.github.io/ARMAN-APP-STORE/

## Add another app
Edit `apps.json`, add a new object inside the `apps` array, and set its downloadUrl to:
https://github.com/OWNER/REPOSITORY/releases/latest/download/EXACT-FILENAME.apk

The APK filename must stay exactly the same in every new release of that app.
