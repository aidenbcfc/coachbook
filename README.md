# Coach Book: setup guide

Your own app for clients, programmes, sessions, PRs, body stats and payments.
It runs on your phone, works with no signal, and keeps all client data on your phone.
Nothing is uploaded anywhere.

## 1. Put it online (one time, about 10 minutes, free)

1. Go to **github.com** and create a free account.
2. Tap **+ → New repository**. Name it `coachbook`, set it to **Public**, tick **Add a README**, then tap **Create**.
   (Public is fine. Only the app's code goes here, never client data.)
3. In the repository tap **Add file → Upload files**. Drag in **everything inside this folder**, including the `icons` folder. Then tap **Commit changes**.
   - On a laptop, drag the whole contents of the unzipped folder in at once.
4. Go to **Settings → Pages**. Under "Branch" choose **main** and **/(root)**, then tap **Save**.
5. Wait 1–2 minutes. Your app is now at:
   `https://YOUR-USERNAME.github.io/coachbook/`

## 2. Install it on your S25 Ultra

1. Open that link in **Chrome**.
2. Tap **⋮ → Add to home screen → Install**.
3. Open Coach Book from your home screen, go to **Settings**, and add your name, business name and **WhatsApp number**.

## 3. Daily use

- **Clients → + Add**: add a client and (optionally) their package, e.g. 10 sessions for £250.
- **Programme tab**: build their programme, or copy one from **Templates**.
- **+ Log session**: pick the day. Weights fill in from last time. Ticking "PT session" uses one session from their package.
- **Send to client**: sends a WhatsApp link with their programme.

### What the client does
1. Opens the link (no app or login needed). After that it works without signal.
2. Logs each workout and ticks off sets, and can add weigh-ins.
3. Taps **Send N updates to Aid**. WhatsApp opens with a link addressed to you.

### What you do
Tap the link they send. Coach Book opens and adds their workouts and weigh-ins.
If the link opens in the browser instead of the app, copy their whole message and use **Import client log**.
Sending the same log twice won't create duplicates.

If you change a programme, tap **Send** again. The client's logged history is kept.

## 4. Back up weekly (important)

All data lives on your phone. If the phone is lost or Chrome's data is cleared, it's gone.
Go to **Settings → Back up now** and save the file to Google Drive or email it to yourself.
**Restore from file** loads a backup on a new phone or laptop.

## Privacy

- Client links contain only the programme, the client's first name and their best lifts.
  They never contain health notes, private notes, money or photos.
- Progress photos and injury/health notes stay on your phone only. Under UK GDPR these count as sensitive data:
  get the client's OK before taking photos, and delete clients' data when they ask you to.

## Updating the app later

Upload the changed files to the same GitHub repository. Then, in `sw.js`, change
`VERSION = 'coachbook-v1.1'` to a new number (e.g. `v1.2`) so phones fetch the update.
Phones pick up the new version the second time they open the app.
