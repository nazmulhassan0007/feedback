# Designer Performance Rating Form (PEN UX/UI Team)

Static form hosted on Vercel. Responses are saved to your own Google Sheet.

## 1. Connect the Google Sheet (5 min)
1. Create a new Google Sheet, e.g. "Designer Performance Rating – Responses".
2. Extensions > Apps Script. Delete the sample code and paste `google-sheet-endpoint.gs`. Save.
3. Deploy > New deployment > type: Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click Deploy, allow access, and copy the **Web app URL** (ends with `/exec`).
5. Open `config.js` and paste that URL in place of `PASTE_YOUR_WEB_APP_URL_HERE`.

## 2. Deploy to Vercel
Option A – drag & drop: go to https://vercel.com/new, choose to deploy without Git / upload,
and drop this folder.

Option B – CLI:
```
npm i -g vercel
cd performance-rating-form
vercel --prod
```

Option C – GitHub: push this folder to a repo, then import it at https://vercel.com/new.

Vercel gives you a link like `https://performance-rating-form.vercel.app`. Share that with stakeholders.

## Responses
Open the Google Sheet. Each submission is one row in the "Responses" tab.
Only you can see the sheet, so stakeholders never see other people's reviews.
