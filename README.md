# FF Squad Hub — Free Fire Guild & Custom Room App (Online PWA)

Installable Progressive Web App (PWA) for managing Free Fire squad members, admin/player login, live custom room broadcast alerts, RSVP slots, live squad chat, MVP leaderboard, and balanced 4v4 team generation.

## Features
- **Online Live Sync (Firebase Firestore):** When Admin sends a Custom Room alert from one phone, every online player receives it immediately with sound chime + browser notification.
- **PWA Phone App:** Players can tap **"Add to Home screen"** on Android / iPhone to use it like a native app.
- **Admin Controls:** Add/edit/remove Free Fire players, send custom room alerts (Room ID, Password, Map, Mode, Slots, Rules), pin chat, update match history & Booyahs/Kills.
- **Player Features:** Register/Login, copy Room ID/Password & UID in one tap, WhatsApp invite text generator, RSVP slots ("Main Aa Raha Hoon!"), squad chat, sensitivity presets.

## Default Demo Login
- **Admin:** `admin` / `admin123`
- **Player:** `zain` / `123`

> Change the Admin password immediately after connecting your live Firebase database!

## Go Live in 2 Steps (100% Free)

### Step 1: Online Hosting (Public URL)
- **GitHub Pages:** Push this folder to a GitHub repo (`main` branch). The included `.github/workflows/pages.yml` automatically deploys it to `https://<username>.github.io/<repo>/` after enabling **Settings → Pages → Source: GitHub Actions**.
- **Or Netlify Drop:** Drag & drop this folder on `https://app.netlify.com/drop` for an instant HTTPS link.

### Step 2: Live Multi-Phone Sync (Firebase)
1. Open [Firebase Console](https://console.firebase.google.com) and create a free project.
2. Go to **Build → Firestore Database → Create Database** (start in test mode).
3. Go to **Project Settings → Your Apps → Web (`</>`)** and copy the `firebaseConfig` object.
4. Paste it into `config.js` (or open the app as Admin → **Cloud Setup** → paste JSON → **Download `config.js`**).
5. Push the updated `config.js` to GitHub — now EVERY player on ANY phone shares the exact same live squad hub!

## Security Note
Quick-start rules in `firestore.rules` allow rapid setup for private friend squads with SHA-256 passcode hashing in the browser. For large public guilds, migrate user sign-in to **Firebase Authentication** and lock Firestore rules to `request.auth != null` + admin UID checks.
