<p align="center"><img src="docs/logo.svg" width="120" alt="Send Them a Mission logo"></p>

# Send Them a Mission

Turn any favour into a game quest.

🎯 **Live site:** https://shehjadnoor.github.io/send-them-a-mission/

![screenshot](docs/screenshot.png)

Write a mission for a friend, partner, family member or teammate — title,
briefing, location, time limit, difficulty, hearts. Send the link. They open
it, get the briefing, hit **Accept** and the clock starts.

The sender watches it happen live: opened, accepted, countdown, reactions,
proof photo, complete/failed. No account for anyone.

## Features

- 50 preset dares (trending / friend / partner / family / team) + custom
- English + বাংলা, language travels inside the link
- Short share links, live tracking, reactions, mirrored countdown
- Sender approves or rejects the proof (photo, text, or trust mode)
- Profile with avatar, Hall of Fame: trophies, badges, XP, rival record
- Map pin with distance, daily dare + streak, group missions, rematch
- Global visited / sent / completed / played counters, no fake numbers
- Result card PNG, cloud profile backup with a recovery code
- PWA, works offline after first visit

## Run locally

```bash
npm run serve
# http://localhost:8000
```

Without Firebase config it runs in demo live mode (syncs across tabs on the
same device). For real two-phone sync, set up Firestore — see
[SETUP_LIVE.md](SETUP_LIVE.md). The web config in `js/firebase-config.js`
is public by design; the Firestore rules are the security.

## Deploy

Static hosting is enough (GitHub Pages / Netlify / Vercel configs included).
For GitHub Pages: push to a public repo, then Settings → Pages →
Deploy from a branch → `main` / `(root)`.

## Tests

```bash
npm test
```

## License

MIT
