# MailAsGo website

The marketing site for [MailAsGo](https://mailasgo.com): the home page, pricing and deliverability. It runs on Vercel. The app (sign-in, dashboard, billing, help and docs) is a separate project on Railway.

## Run it

```bash
npm install
npm run dev
```

`npm test`, `npm run lint` and `npm run build` check it.

## Settings

| Variable | What it is | Without it |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | The app's address, like `https://app.mailasgo.com` | The app's Railway address |
| `SITE_URL` | This site's address | The Vercel project's production domain |
| `NEXT_PUBLIC_NEWS_FORM_ID` | The ID of MailAsGo News's signup form in the app. Turn the form on there, with no list of allowed sites | No signup form in the footer |
| `NEXT_PUBLIC_NEWS_FREQUENCY` | How often MailAsGo News goes out, as the form says it, like `once a month` | No signup form in the footer |
| `MINILYTICS_API_KEY` | Minilytics' API key (Settings & install, Bot analytics), for reporting crawlers (`proxy.js`) | Crawlers aren't reported |

`MINILYTICS_API_KEY` is the only secret here: set it on Vercel, never in the code and never with a `NEXT_PUBLIC_` name.

## Where the prices come from

The app serves prices, sending limits and delivery numbers at `/api/site`, and this site reads them every hour. Change a price in the app only. `lib/site-data.json` is a copy used when a build can't reach the app:

```bash
curl -s https://app.mailasgo.com/api/site > lib/site-data.json
```

Links to `/signin`, `/help`, `/docs` and `/billing` go to the app (`lib/urls.js`).

## License

AGPL-3.0, as in [LICENSE](LICENSE). Parts come from the open-source MailCheap project.
