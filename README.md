# La Strada del Futuro · Boh · Italiano 3

**Live link:** https://appuccinohub.github.io/la-strada-del-futuro/

Eight song activities for Italiano 3, Unità 3 (E dopo, che farai?): the futuro semplice, built on the song *La Strada del Futuro*.

## Links
- Start (directions): https://appuccinohub.github.io/la-strada-del-futuro/
- Activities page: https://appuccinohub.github.io/la-strada-del-futuro/?home=1
- Activity 1 · Ascolta e canta: https://appuccinohub.github.io/la-strada-del-futuro/?a=1
- Activity 2 · Chi parla?: https://appuccinohub.github.io/la-strada-del-futuro/?a=2
- Activity 3 · Quale verbo?: https://appuccinohub.github.io/la-strada-del-futuro/?a=3
- Activity 4 · Le desinenze: https://appuccinohub.github.io/la-strada-del-futuro/?a=4
- Activity 5 · Completa la canzone: https://appuccinohub.github.io/la-strada-del-futuro/?a=5
- Activity 6 · Costruisci: https://appuccinohub.github.io/la-strada-del-futuro/?a=6
- Activity 7 · Trasforma: https://appuccinohub.github.io/la-strada-del-futuro/?a=7
- Activity 8 · Parla e scrivi: https://appuccinohub.github.io/la-strada-del-futuro/?a=8
- All links on one page: https://appuccinohub.github.io/la-strada-del-futuro/links.html (and links.docx for printing or Google Classroom)

## How it works
- One static site: index.html, app.js, content.js, data.js, style.css, plus img/, audio/, fonts/. No logins, no tracking, no data collection.
- Progress is stored only in the student's browser (localStorage key `lastrada_v1`). If storage is blocked, the app still works.
- Works offline after the first visit (sw.js).
- Recording uses the device microphone only. Nothing is uploaded and there is no speech recognition.

## Boh Cashi
Finishing an activity adds Boh Cashi to localStorage `boh_bc_inbox_3` (25 the first time, 5 on a replay, plus 50 the first time an activity reaches Imbattibile). Boh Italiano 3 collects that inbox the next time it opens.
This only works on the same domain as Boh: both sites are served from appuccinohub.github.io, so they share storage. If either one is moved to a different domain, the Boh Cashi will not carry over (the activities still work).

## Adding the tile to Boh
boh-tile-snippet.txt has a script block (`boh-song-tile-lastrada-v1`) that adds a bonus tile on the Italiano 3 Unità 3 path. It is NOT added to Boh; paste it into italiano3/index.html only if you want the tile.

Song, lyrics, artwork and activities © 2026 Assunta Scotto. All rights reserved.
