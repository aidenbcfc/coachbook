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

- **Clients → + Add**: the set-up page records their goals, training days, PT sessions per week, experience and health. Save it and you get the 3 best-matching programmes, already adjusted for any injuries. If you tick a condition marked for GP clearance, get sign-off before starting.
- **Training tab**: choose a programme (library, your templates or blank), then pick the **Week** and **Day** from the dropdowns. That day's workout opens ready to log: enter the weight, tick each set, tap **Save session**. Weights for next time update automatically. Once a session is logged, the programme is locked for the rest of that day. Finished days lock from the next day (you can unlock one to fix a mistake). Tap **⇄ change** on an exercise to swap it mid-session, or use + Exercise / ✕: this updates the programme from that day on, while finished sessions keep what was actually done. "Edit programme" changes anything else; switching programme keeps the old one in the dropdown.
- **Send Week N**: sends a WhatsApp link with just that week's workouts and weights. Send the next week when they're ready.

### Consultations (Consults tab)
1. **+ New**: add a lead (e.g. from the Snap gym floor) or pick an existing client for a review.
2. **Send pre-consult form**: they get a WhatsApp link to fill in goals, lifestyle and the health questions, and **sign the declaration with their finger**, then send it back. Tap their link and the answers and signature drop into the consultation (answers marked "from form").
3. Go through the 4 steps together: Goals → Lifestyle → Health → Plan & sign-up.
4. Finish with an outcome: **Signed up** creates the client with their programme, package and payment, then opens their Body tab so you can add starting measurements and photos. **Thinking about it** sets a follow-up that shows on Home. **Print / PDF** saves a signed copy for your records.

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

Upload the changed files to the same GitHub repository (replace the old ones).
When online, the app always loads the newest files, so updates show up the next time you open it (give GitHub 1-2 minutes after uploading).
If something ever looks half-updated, close the app fully and reopen it.
