# Launch evidence (TSIS T8)

## Hosting
- Host: InfinityFree, free plan. Account `if0_43605462`, created 2026-12-03, status Active.
- URL: https://nikita-dev.page.gd (free subdomain). Website IP 185.27.134.223 (DNS already resolves to it).
- SSL: free subdomains get InfinityFree's system-wide certificate automatically. The panel no longer issues custom certificates for them.

## First deploy (task 5.2), 2026-12-03: problems log
| Time (local, UTC+5) | Problem | Evidence | Action |
|---|---|---|---|
| ~21:40 | Online File Manager (filemanager.ai) shows an empty root, no `htdocs` | screenshot | waited, refreshed |
| ~22:00 | `https://nikita-dev.page.gd` and `http://…`: `curl: (52) Empty reply from server` | curl output | — |
| ~22:05 | `cpanel.infinityfree.com`: `ERR_SSL_PROTOCOL_ERROR` (curl: TLS internal error). `www.` and `dash.infinityfree.com` work | browser + curl | checked the status page |
| ~22:10 | InfinityFree incident: "Control Panel on https://cpanel.infinityfree.com unreachable", Down since 09:51 UTC, reoccurred at 12:34 UTC (status.infinityfree.com/issues/2026-12-03-ftp-server-down/) | status page screenshot | waiting for the provider. Upload `out/` manually (File Manager → Upload & Unzip `site.zip`, or FileZilla → `/htdocs`) once it is resolved |
| ~22:40 | FTP server answers (`220 Pure-FTPd`), but the web File Manager upload fails with "FTP login failed" | screenshot `2026-12-03-ftp-login-failed.png` | Same incident; the new account is not yet provisioned on FTP. Retry after the incident is resolved; reset the hosting password if login still fails |
| ~23:35 | The subdomain answers over HTTPS with the system certificate, but shows the InfinityFree default page because `htdocs/` is empty; File Manager upload still does not work | screenshot `2026-12-03-host-default-page.png` | Prepared `site-release.zip` (169 files, Kazakh fixes + HSTS 1 day) and the curl checklist from AI Exchange 10; upload when the File Manager/FTP works |

## Release record
| Item | Value |
|---|---|
| Public URL | https://nikita-dev.page.gd/ (`/kk/`, `/ru/`, `/en/`) |
| Upload method | InfinityFree File Manager → *Upload & Unzip* of `site.zip` (contents of `out/`) into `htdocs/`; FTP (FileZilla, `ftpupload.net`) as the fallback |
| SSL | InfinityFree system-wide certificate for free subdomains (automatic) |
| Final commit | `9fa05ca` on main; the release commit follows the upload |
| Tag | `v1.0.0` (TODO 11.2) |
| Launch date | pending, the upload is blocked by the hosting outage |
| Build | `npm run build` → 28 static pages, `out/` ≈ 169 files, zip ≈ 1.5 MB |

## Post-deploy checks
| # | Check | How | Expected | Result |
|---|---|---|---|---|
| D-01 | HTTP → HTTPS | `curl -sI http://nikita-dev.page.gd/` | `301` to `https://…` | ⏳ after upload |
| D-02 | Root redirect | Open `/` in a browser set to Russian | Lands on `/ru/` | ⏳ after upload |
| D-03 | All pages × 3 languages | Click through the nav in kk/ru/en | No 404, no missing assets | ⏳ after upload |
| D-04 | 404 | `https://nikita-dev.page.gd/en/nope/` | Trilingual 404, status 404 | ⏳ after upload |
| D-05 | Kazakh glyphs, UTF-8 | `/kk/education/`; `curl -sI` → `charset=UTF-8` | ә ғ қ ң ө ұ ү һ і render | ⏳ after upload |
| D-06 | Security headers | `curl -sI https://nikita-dev.page.gd/en/` | HSTS, nosniff, Referrer-Policy, CSP frame-ancestors (if `mod_headers` is on) | ⏳ after upload |
| D-07 | Prerequisite map | `/en/education/map/`: select, search, zoom | Works | ⏳ after upload |
| D-08 | Mobile layout | Phone, 360–430 px | Menu works, no horizontal scroll | ⏳ after upload |
| D-09 | Links | `npx linkinator https://nikita-dev.page.gd/ --recurse` | 0 broken | ⏳ after upload |
| D-10 | Lighthouse | DevTools or `npm run check:lighthouse` against the URL | a11y ≥ 95, perf ≥ 90 | ⏳ after upload |

## Screenshots
Saved in `docs/launch/screenshots/`: the hosting setup and outage (8 files, 2026-12-03). Screenshots of every page in kk/ru/en on desktop and mobile, taken from the release build, are in `docs/screenshots/site/`. Screenshots of the live URL are added after upload.

## Hosting limitations (InfinityFree free plan)
- **Static only:** no Node.js, so no server rendering, middleware or API routes. The language redirect is client-side (ADR-01).
- **Availability:** the shared host can have outages. On 2026-12-03 the control panel and FTP were down during the first deploy (log above). There is no SLA.
- **Limits:** inode/file-count and daily-hits limits. Accounts can be suspended if they exceed them or after inactivity. The site uses about 169 files.
- **Propagation:** a new subdomain can take up to 72 h to be reachable everywhere (DNS caching).
- **Headers and modules:** whether `mod_headers` is enabled is not documented; the security headers are wrapped in `IfModule` (verify with D-06).
- **No custom email, no custom SSL on free subdomains** (the system certificate is used).
- **Build-time values:** the job duration and the footer year refresh only when the site is rebuilt and re-uploaded (review F-10).
- **Manual deploy:** no CI/CD to the host. Each release is a manual upload, so the release must be checked against D-01…D-10.
