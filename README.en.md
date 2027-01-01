<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo-dark.svg">
    <img src="public/logo.svg" alt="OpenStock Japan" width="320">
  </picture>
</p>

<p align="center"><a href="README.md">日本語</a> · English</p>

# OpenStock Japan

OpenStock Japan is an open-source web app that keeps a Japanese company's **shareholder register, cap table, stock options, shareholder and board meetings, and shareholder updates** in one place. It is built around the Companies Act and the tax rules of Japan, for stock companies (kabushiki kaisha, or KK).

You can try an English demo in your browser at [o-stock.org/en](https://o-stock.org/en).

> [!NOTE]
> The app's screens and most of its documents are in Japanese for now. If you would use an English version, please say so in an [issue](https://github.com/japan-gx-group/open-stock-japan/issues).

> [!IMPORTANT]
> The due dates and checks on screen, and the documents made from templates, are practical guides. They are not legal or tax advice.
> Your articles of incorporation, your shareholder and investment agreements, and your lawyer, judicial scrivener or tax accountant always come first.

## What it does

| Area | Details |
|---|---|
| Shareholder register | The items listed in Article 121 of the Companies Act (name, address, class and number of shares, date of acquisition). The register on any record date, Excel export, transfers and splits, consistency checks on the ledger |
| Cap table | Conversion of preferred shares to common, fully diluted ownership, J-KISS conversion (pre-money or post-money cap, discount), next-round simulation, liquidation preference (waterfall) estimates |
| Rounds and share classes | Rounds and allotments, the terms of each class, estimates of stated capital, registration tax and the registration due date |
| Stock options | Plans, grants, exercises and forfeitures, vesting, tax-qualified checks (exercise period, exercise price, yearly limit, major shareholders), the option register |
| Shareholder and board meetings | Notice deadlines, agenda items and the thresholds for ordinary, special and extraordinary resolutions, attendance, proxies and written consent, draft notices and minutes |
| Document templates | Templates for notices, minutes, written resolutions, proxies and the papers used to issue a J-KISS. Have AI write one, or turn the blanks of your own template into fields. Choose a meeting or a round, and the dates, agenda and amounts are filled in |
| Procedure calendar | Procedures with a due date: annual meetings, registrations, tax returns, statutory reports and the end of each officer's term |
| Financial results | Key figures and charts for each period, which you can share with shareholders |
| Shareholder updates | News and monthly reports, and a portal (`/external-portal`) where shareholders see their own holdings and what you have published |
| Library and sharing | Articles, contracts and minutes, visible per shareholder, with share links that expire |
| AI | Import from PDFs of contracts, registry certificates, minutes and accounts, help with forms, drafts of text, document templates. Choose Anthropic (Claude), Google (Gemini) or OpenAI |
| Legal guide | Notes on the Companies Act, the Special Taxation Measures Act and other rules ([docs/legal/](docs/legal/), in Japanese), also readable inside the app |
| Audit support | An append-only audit log that keeps every change with its old and new values and can be checked for tampering, records of sign-ins and exports, two-factor sign-in, an auditor role, account reviews ([docs/system-audit.md](docs/system-audit.md), in Japanese) |

Everything the AI reads is shown as a suggestion. It reaches the ledger only when a person has checked it and saved it.

For document templates, the AI writes only the template. Dates, agenda items, head counts, amounts and names are filled in from the ledger when you make the document, without AI. The J-KISS investment agreement and terms are not included. If you paste in the template from its publisher (Coral Capital), the wording stays as it is and only the blanks become fields. Templates cannot be used for papers addressed to someone you are already in a dispute with, such as demand letters, settlement agreements or court filings.

## How it is built

- [Next.js](https://nextjs.org/) (App Router) and [Supabase](https://supabase.com/) (Postgres, Auth, Storage)
- Self-hosted, with one deployment for one company. Business data such as the shareholder register cannot be read directly from the browser ([docs/architecture.md](docs/architecture.md), in Japanese)

## Run it locally

You need Node.js 24 or later and Docker.

```bash
git clone https://github.com/japan-gx-group/open-stock-japan.git
cd open-stock-japan
npm install

# Start Supabase locally (the first run takes a few minutes to download images)
npx supabase start

# Put the API URL, anon key and service_role key it prints into .env.local
cp .env.example .env.local

# Recreate the database with demo data
npm run db:reset:demo

npm run dev   # http://localhost:3100
```

Sign-ins for the demo data, which describes a fictional company. The password is `password123` for all of them.

| Email | Role |
|---|---|
| `admin@example.com` | Admin |
| `member@example.com` | Member |
| `viewer@example.com` | Viewer |
| `audit@example.com` | Auditor (can see the data and the audit log, and change nothing) |
| `shareholder@example.com` | Shareholder (can use the shareholder portal only) |

To start without demo data, run `npm run db:reset`, then create the first admin and the company at `/signup`.

For production, invitation emails and AI settings, see [docs/setup-guide.md](docs/setup-guide.md) (in Japanese). In production, the first sign-up (`/signup`) asks for a setup passphrase, which you set in the `SETUP_TOKEN` environment variable.

## Documents

These are in Japanese.

- [docs/setup-guide.md](docs/setup-guide.md): setup and operation
- [docs/architecture.md](docs/architecture.md): structure and coding conventions
- [docs/system-audit.md](docs/system-audit.md): the audit log, sign-in, what the operating company has to do, and the limits
- [docs/legal/](docs/legal/): notes on the law, and the source of each figure the app uses ([rules.md](docs/legal/rules.md))
- [docs/brand.md](docs/brand.md): logo and colors
- [CONTRIBUTING.md](CONTRIBUTING.md): how to contribute
- [SECURITY.md](SECURITY.md): how to report a vulnerability

The website also has illustrated [guides](https://o-stock.org/guides) and [release notes](https://o-stock.org/releases), in Japanese.

## Development

```bash
npm run verify             # Runs the checks below and a production build, in the same order as CI

npm run lint
npm run typecheck
npm test
npm run check:migrations   # Checks that migrations contain DDL only
```

The conventions are in [AGENTS.md](AGENTS.md), shared by people and AI agents, and the steps for taking part are in [CONTRIBUTING.md](CONTRIBUTING.md). Both are in Japanese. Issues in English are welcome.

## About the law

[docs/legal/](docs/legal/) sums up what we checked in material published by e-Gov, the National Tax Agency, the Ministry of Economy, Trade and Industry, the Ministry of Justice and the Financial Services Agency as of November 11, 2026. Anything we could not confirm is listed at the end of each file. When the law changes, update `docs/legal/rules.md` together with the constants in `src/lib/legal/`. Reports and pull requests are welcome.

## License

[Apache License 2.0](LICENSE). Copyright notices and the software and fonts it builds on are in [NOTICE](NOTICE).

"J-KISS" is the name of an investment agreement template published by Coral Capital, and of the stock acquisition rights based on it. The text of the template is not included in this repository (see section 6.1.1 of [docs/legal/02-share-issuance.md](docs/legal/02-share-issuance.md), in Japanese). OpenStock Japan is not affiliated with or sponsored by Coral Capital.
