# WishHub — Birthday / Sorry / Achievement

Professional wish pages. Open `index.html` in any browser, or host the whole
folder on GitHub Pages (Settings → Pages → deploy from branch).

## Folder structure
```
index.html          Hub — pick an occasion
birthday.html       Birthday page + link generator
sorry.html          Apology page (runaway No button)
achievement.html    Milestone page
css/style.css       All styling (orange/black/cream, dark + light)
js/app.js           Theme, countdown, personalisation, link generator, share
js/confetti.js      Confetti + balloons engine
js/music.js         Background song player
assets/             Put your song here as song.mp3
```

## Generate a new birthday link
Open `birthday.html`, fill the "Make a wish link" form, click
**Generate new link**, copy it and send it on WhatsApp.
The link looks like:
`birthday.html?name=Ahmed&msg=Happy+Birthday!&date=2000-05-14`
Name, message, photo URL and date travel inside the link — no database.

## Background song
- Default: built-in Happy Birthday melody (no file needed). Press ▶ bottom-right.
- Your own song: save it as `assets/song.mp3`, then in `js/music.js`
  set `USE_SONG_FILE = true`.
- Or click the track name on the page and pick any MP3 from your device.

## Design
Signal orange on black and cream, poster-size capital headings,
scroll-reveal animations, dark/light mode (saved), fully responsive.
