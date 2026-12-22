# The Last Secret
## Run
Unzip and open `index.html` in Chrome, Edge, Firefox or Safari. No internet or server needed.
On Android, extract the whole ZIP first (opening index.html inside the ZIP will not load the files).
## Change photos
Replace a file in `assets/images/` using the same name, or edit paths and captions in `js/config.js`.
Main birthday photo: adviti-photo-1.jpg. Your greeting photo: my-photo-1.jpg.
## Change the message, name or secret word
Edit `js/config.js` (letter, final, sender, secret).
## Sound
Off by default. Built-in synthesized tones work without files. To use your own, add ambient.mp3,
mystery.mp3, click.mp3, door.mp3, envelope.mp3 and celebrate.mp3 to `assets/audio/` (only audio you may use).
## Hosting
Netlify: drag the folder onto app.netlify.com/drop. GitHub Pages: upload the files, then Settings > Pages.
Either way, anyone with the link can see the photos (noindex only asks search engines to skip it).
For privacy, share the folder or ZIP directly instead, or use a password-protected host.

The secret word is सुरुवात or BEGIN.
## Testing checklist (Marathi version, headless Chromium, local file)
- PASS: JavaScript syntax check.
- PASS: full story and replay at 320, 390 and 1440px; no broken photos, no sideways overflow where measured. Missing MP3 console messages are expected. Other widths not re-tested.
- NOT TESTED: real phones, Safari, Firefox, visual appearance by eye, audio quality.
