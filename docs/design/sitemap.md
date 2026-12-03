# Sitemap (TSIS T3)

All pages exist in three languages under a URL prefix. `trailingSlash: true` means every page is a folder with an `index.html` in `out/`.

```mermaid
flowchart TD
  root["/ — language chooser<br/>(JS redirect: saved → browser → en;<br/>plain links without JS)"]
  root --> kk["/kk/"] & ru["/ru/"] & en["/en/ — Home"]
  en --> edu["/en/education/<br/>KBTU · program · school · languages · subjects by semester"]
  edu --> map["/en/education/map/<br/>prerequisite map, full width"]
  en --> exp["/en/experience/<br/>timeline · HFT areas · teaching results"]
  en --> proj["/en/projects/<br/>blueprint project sheets"]
  en --> beyond["/en/beyond/<br/>hobbies · achievements · extracurricular"]
  en --> plans["/en/plans/<br/>short and long term"]
  en --> contact["/en/contact/<br/>channels · privacy statement"]
  nf["/404.html<br/>trilingual, served by Apache for any unknown URL"]
```

| Path | Page slice | Title key | Reachable from |
|---|---|---|---|
| `/` | `pages/choose-language` | static "Nikita Li" | direct visit |
| `/{lang}/` | `pages/home` | `meta.pages.home` | header logo, nav, 404 |
| `/{lang}/education/` | `pages/education` | `meta.pages.education` | nav, Home section card |
| `/{lang}/education/map/` | `pages/education` (`EducationMapPage`) | `meta.pages.map` | Education "Open full screen", Home stat tile |
| `/{lang}/experience/` | `pages/experience` | `meta.pages.experience` | nav, Home |
| `/{lang}/projects/` | `pages/projects` | `meta.pages.projects` | nav, Home CTA and featured strip |
| `/{lang}/beyond/` | `pages/beyond` | `meta.pages.beyond` | nav, Home |
| `/{lang}/plans/` | `pages/plans` | `meta.pages.plans` | nav, Home |
| `/{lang}/contact/` | `pages/contact` | `meta.pages.contact` | nav, footer, Home |
| `/404.html` | `pages/not-found` via `app/global-not-found.tsx` | "404 · Nikita Li" | Apache `ErrorDocument 404` and `403` |

Every section is at most **one click** from any page (the header nav is on all pages), which meets NFR-02 (≤ 2 clicks).
