# Aura Smile search and launch checklist

Checked on 19–20 December 2026. The production checks cover the public website and business listings. The comparison table uses local production builds. Yandex Webmaster was available. The signed-in Google account lacked Search Console access to the HTTPS property. No patient data was requested.

## 1. Check the domain after deployment

The preferred address is [https://aura-smile.uz/](https://aura-smile.uz/). Before this release the HTTPS apex worked, HTTP also returned 200 and the certificate for `www` failed validation. The apex certificate covered only `aura-smile.uz`. Use the HTTPS apex for every listing and link.

1. In [GitHub Pages settings](https://github.com/shakhzod-madmarov/aurasmile.uz/settings/pages), confirm the custom domain is `aura-smile.uz` and that the deployment source serves the published `gh-pages` branch.
2. In [AHOST](https://clients.ahost.uz/clientarea.php), check the existing `www` CNAME for `aura-smile.uz`. It pointed back to `aura-smile.uz` at the time of the audit. GitHub recommends pointing `www` directly to `shakhzod-madmarov.github.io` without a protocol or repository path. Keep the four apex A records and all unrelated records. The observed DNS TTL was four hours. [GitHub custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. Once GitHub validates the domain and issues the certificate, enable **Enforce HTTPS** and reload the page to confirm the setting persists. Confirm that both HTTP and HTTPS versions of `www` and the HTTP apex redirect to the HTTPS apex. Test a service URL as well as the homepage. [GitHub HTTPS instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## 2. Publish and verify

The existing deployment workflow runs on a push to `main`. Include the new thumbnails, icon files and package lock. Check the [deployment run](https://github.com/shakhzod-madmarov/aurasmile.uz/actions/workflows/deploy.yml) and the IndexNow responses. A successful build alone does not show that a search engine indexed the pages.

- Confirm the green header, language links, phone, booking form, video controls and mobile menu on the published site. Confirm the clinic's booking software is publishing real appointment times.
- Open the [96 px PNG](https://aura-smile.uz/favicon-96x96.png), [ICO](https://aura-smile.uz/favicon.ico) and [SVG](https://aura-smile.uz/favicon.svg) in a fresh browser profile. Expect the white tooth with a face silhouette on emerald green. Keep these URLs stable.
- Check [robots.txt](https://aura-smile.uz/robots.txt) and the [sitemap](https://aura-smile.uz/sitemap.xml). The release has 27 routes in each of Uzbek, Russian and English. Test the homepage, contact and treatment pages in the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org validator](https://validator.schema.org/).
- Before release, run `npm ci`, `npm run lint`, `npm run build` and `npm run verify:seo` in `frontend`. The checks cover the generated files, internal links including fragments, unique titles and descriptions, language alternates, icon dimensions, sitemap URLs and the 404 page.

The live scheduling service reported “Online booking is turned off.” Confirm whether the clinic wants online requests. If it does, enable them in FuTib Stomatolog and publish availability for the existing site. Verify the dates in [the booking page](https://aura-smile.uz/qabul/) before promoting online booking. Patients can use either phone number while slots are unavailable.

## 3. Request a fresh crawl

1. In [Google Search Console](https://search.google.com/search-console), select the domain or HTTPS property. Confirm the sitemap has been read. Inspect the homepage, run the live test, then request indexing. Check the selected canonical and last crawl time for key pages below.
2. In [Yandex Webmaster](https://webmaster.yandex.com/), check the preferred host, sitemap processing, crawl errors and pages in search. Use [Reindex pages](https://webmaster.yandex.com/site/indexing/reindex/) for the homepage and key changed pages.
3. Check the public website and booking fields in Google Business Profile, [Yandex Maps](https://yandex.uz/maps/org/aura_smile/157173425288/), Clinics.uz and the clinic's social profiles. The live Yandex card showed the correct site and phone during this check. List **+998 95 338 99 88** first and **+998 97 646 93 03** second. Use [the booking page](https://aura-smile.uz/qabul/) for appointment links.

The three live favicon files already returned 200 before these changes, and the crawler rules allowed access. The generic globe alone cannot identify the cause. Google says a refresh may take days to weeks and does not guarantee a favicon. Yandex describes an update period of about two weeks after crawling. [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search) · [Yandex favicon guidance](https://yandex.com/support/webmaster/en/search-results/favicon)

## 4. Measure the searches patients use

These are candidate searches based on the screenshots and clinic services. Search volume and rankings were unavailable for this market.

| Patient search | Intended landing page |
| --- | --- |
| Aura Smile Jizzax · Jizzaxda 24/7 stomatologiya | [Homepage](https://aura-smile.uz/) |
| tishim ogriyapti · tunda tish og‘rig‘i | [Toothache](https://aura-smile.uz/tish-muammolari/tish-ogrigi/) |
| Jizzaxda tish oqartirish | [Whitening](https://aura-smile.uz/xizmatlar/oqartirish/) |
| bolalar tish shifokori Jizzax | [Children's dentistry](https://aura-smile.uz/xizmatlar/bolalar-stomatologiyasi/) |
| ayol stomatolog Jizzax | [Dentists](https://aura-smile.uz/shifokorlar/#malika-abduraximova) |
| tish davolash narxlari Jizzax | [How treatment costs are determined](https://aura-smile.uz/xizmatlar/#narxlar) |
| Аура Смайл Джизак · круглосуточная стоматология Джизак | [Russian homepage](https://aura-smile.uz/ru/) |
| 24/7 dentist in Jizzakh | [English homepage](https://aura-smile.uz/en/) |
| Jizzax viloyati stomatologiya · Zomindan Jizzaxga tish davolatishga | [Yo‘l va qabul](https://aura-smile.uz/jizzaxga-safar/) |
| лечение зубов в Джизаке для иногородних | [План поездки](https://aura-smile.uz/ru/jizzaxga-safar/) |
| visiting Uzbekistan for dental care | [Travel and appointment guide](https://aura-smile.uz/en/jizzaxga-safar/) |

### Regional searches

Keep one real clinic address in Jizzakh. Google considers relevance, distance and prominence for local results. The clinic is in the city of Jizzakh, at 85 Gavhar Street in Toshloq. [Jizzakh Region](https://gov.uz/oz/jizzax/pages/about) borders Kazakhstan, Tajikistan and the Uzbek regions of Sirdaryo, Samarkand and Navoiy. The guide links to eight route planners and covers language, return visits and scheduling for people coming from elsewhere in Uzbekistan or from its [five neighboring countries](https://gov.uz/en/mfa/sections/view/14501). [Google local ranking guidance](https://support.google.com/business/answer/7091) · [Google search spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

For national and international visibility, measure the three travel pages separately. Compare impressions from Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan and Afghanistan. Compare Jizzax, Жиззах, Джизак and Jizzakh searches for adults, children, pain, implants, whitening, orthodontics and visit planning. Prioritize the city, nearby districts and the two bordering countries. This prioritization is based on geography. Search demand is unverified. Ask reception to track which language visitors prefer and how they found the clinic, in aggregate. Prioritize further translations using actual enquiries and a fluent reviewer. Keep the appointment languages accurate.

After four weeks, compare the latest 28 days with the previous 28 in both webmaster tools. Filter by Uzbekistan, device, page and language. Track branded and service searches separately. Record impressions, clicks, click-through rate and which URL appeared. Check real mobile Core Web Vitals when sufficient field data exists.

For impressions with few clicks, compare the displayed snippet with the page heading and patient intent. For missing pages, check indexing status, canonical selection and crawl errors first. Publish current prices or ranges only after the clinic confirms them. Have the clinic review medical guidance and document the actual reviewer and review date before adding review claims.

Google selects extra links and AI citations automatically. Descriptive headings, accurate content and crawlable links help discovery. The keywords meta tag has no effect on Google ranking. [Sitelinks](https://developers.google.com/search/docs/appearance/sitelinks) · [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Supported metadata](https://developers.google.com/search/docs/crawling-indexing/special-tags)

## Local test results

Mobile Lighthouse 13.9.1 compared the existing local production build with the updated homepage in Chrome on localhost. Both runs blocked Yandex, the booking provider and Google Fonts. The updated site serves its own fonts. These results describe one lab comparison. They cannot predict live visitor experience or search rankings.

| Homepage measurement | Earlier build | Updated build |
| --- | ---: | ---: |
| Total transfer | 3,048 KiB | 367 KiB |
| First contentful paint | 1.1 s | 1.1 s |
| Largest contentful paint | 1.6 s | 1.4 s |
| Total blocking time | 150 ms | 340 ms |
| Performance | 98 | 92 |
| Accessibility | 96 | 100 |
| SEO | 100 | 100 |

The page transferred 88% fewer bytes. Main thread blocking varied between runs and was worse in this comparison. Monitor actual interactions on mobile with field data.

Chrome checks covered 312 combinations of page, language and screen width between 280 and 2560 CSS pixels. All 81 site routes were also checked locally with JavaScript disabled. Interaction tests used simulated appointment availability. No patient booking was submitted.
