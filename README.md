# YURAIKI — Brand Website + Official Policy Center

Static HTML website for GitHub Pages.

## Second app: Hammer Go!

- `games/smash-your-way-up/index.html` — game introduction and policy center
- `games/smash-your-way-up/{ko,en}/privacy.html` — game privacy policy
- `games/smash-your-way-up/{ko,en}/terms.html` — game terms
- `games/smash-your-way-up/{ko,en}/refund.html` — payments and refunds
- `games/smash-your-way-up/{ko,en}/data-deletion.html` — data deletion
- Policy source: `C:/AndroidProject/Hammer/docs/legal/game/`, copied on 2026-10-25. Keep website policies aligned with the app's bundled legal documents when features change.
- These policies apply separately from Kiddymind AI. The game currently uses AdMob/UMP, local saves, and an age 14+ entry flow; real-money billing is not connected.
- Before public release, finalize the outstanding operator/privacy notices listed in `C:/AndroidProject/Hammer/docs/CONSENT_AND_GAME_POLICIES.md` (privacy contact, support-email retention, and Google contractual/international processing details). Publishing the website does not configure AdMob messages or Play Console disclosures.

## Pages
- `index.html` — YURAIKI brand site
- `privacy.html` — Privacy Policy
- `child-safety.html` — Child Safety / Parent Guide
- `refund.html` — Payments & Refunds
- `terms.html` — Terms of Service
- `contact.html` — Contact
- `styles.css` / `script.js`

## Current product assumptions reflected here
- Primary target age: 3–8
- Child direct identifiers are not collected
- Parent-set nickname may be processed
- Parent email may be processed for support and purchase-related functions
- Photos selected for coloring are processed on-device and are not uploaded to YURAIKI servers
- Purchase access is restricted to Parent Mode
- Parent Mode can use a parent-set PIN and an additional parent verification step
- Digital goods/purchase/use records are retained for delivery, restore, backup, and support
- Colored artwork/design information may be stored for backup/restore
- Current service does not show advertising

## MUST CONFIRM BEFORE PUBLICATION
1. Replace `[사업자등록번호 입력]` with the actual business registration number.
2. Confirm the exact parent email/account architecture. Do not describe an account system that the app does not actually have.
3. Confirm exactly what artwork/colored-design data is uploaded to the server and retained. If backup is cloud-based, document server location, processors, retention, deletion and security.
4. Confirm all SDKs (Firebase, Crashlytics, analytics, etc.). The Privacy Policy and Google Play Data Safety form must match the actual build.
5. Do not claim that YURAIKI collects raw card numbers. Google Play Billing should handle payment credentials if that is the actual implementation.
6. Confirm Parent Mode implementation. A math challenge can be an additional gate, but do not describe it as legal "parental consent" by itself.
7. For EU users, confirm GDPR applicability and the lawful basis/parental-consent flow where required. For Korea, review PIPA and applicable child/teen data rules.
8. Confirm Google Play Target Audience, Families, Data Safety, Content Rating and purchase declarations against the production APK/AAB.
9. Confirm Korean e-commerce/consumer-law refund wording with the final Google Play billing flow.

## GitHub Pages
Upload the files to a repository, then enable GitHub Pages from the repository's Pages settings. A custom domain such as `yuraiki.kr` can be configured after DNS setup.

## Important
This website is a product/policy template, not legal advice. The final policies should be reviewed against the actual app build, backend, SDK list and Korean/EU/US legal requirements before launch.

## Smart Glasses Bluetooth Signal Finder

- App name: 스마트 안경 탐지기, 블루투스 신호검색 (Smart Glasses & Bluetooth Finder)
- Policies: apps/smart-glasses-scanner/privacy.html and terms.html (Korean).
- Check scanner features in the Android project before publishing policy changes.
- Keep disclosures aligned with transient scans, saved devices, magnetic readings and AdMob/UMP.

## App features

- Verify KiddyMind against `C:/AndroidProject/drawing/DrawingAI`. The older top-level
  checkout lacks the Aesop shelf. Check `AesopStoryCatalog.kt`, the public title
  list and the localized resources together. The three fable images come from
  `drawable-nodpi/story_shelf_01.webp` through `story_shelf_03.webp`.
- Confirm VidLens text recognition and PDF export separately in `C:/AndroidProject/vidlens`.
  Check sensor labels and capabilities in `C:/AndroidProject/scanbluetooth`.
- Check the store rollout before claiming availability on all devices.

## Search metadata and publication checks

The public website source is maintained in `yuraiki/yuraiki.github.io`. GitHub Pages
serves the site at `https://yuraiki.kr/`; keep the existing `CNAME`.

- Edit localized text in `_kiddymind/copy.json` or `_hammer/copy.json`. Edit the Korean and English utility guides in `_guides/copy.mjs`. All
  generators use `_shared/sitemap.mjs` to keep all products in the sitemap.
- For Hammer Go!, update `storeName` in each language when a Google Play title
  changes. Keep the installed app name and the Play package identifier stable.
- `_kiddymind/metadata.mjs` links the company, website, app, localized pages, and
  visible questions with stable identifiers. All locales use one app URL.
- FAQ structured data mirrors the visible questions and answers exactly. It does
  not promise Google FAQ rich results, search rankings, or AI citations.
- Preserve the company homepage metadata alongside its visible app descriptions.

Before committing a content or metadata change, run:

```sh
node _kiddymind/build.mjs
node _hammer/build.mjs
node _guides/build.mjs
node _kiddymind/build.mjs --check
node _hammer/build.mjs --check
node _guides/build.mjs --check
python3 _kiddymind/check_site.py
```

The checks validate all 24 localized pages, 141 visible FAQ answers, canonical and
language links, local targets, app identity, homepage metadata, and sitemap.
The KiddyMind generator check and shared Python validator also run on pushes to
`main` and on pull requests.
GitHub Pages retains its existing deployment configuration; after a push, confirm
the published page content matches the commit before reporting deployment complete.
