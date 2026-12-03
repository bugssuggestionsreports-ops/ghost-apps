# Separate privacy policies for Ghost_ apps

Each app must have its own privacy policy that accurately describes that app's real data practices.

## Current policy
- Clash Upgrade Alerts: `privacy/clash-upgrade-alerts.html`
- The Clash Upgrade Alerts detail page links to this URL.
- The former `privacy.html` address redirects to the Clash Upgrade Alerts policy for existing links.

## Add a policy for a future app
1. Copy `privacy/TEMPLATE.html` to `privacy/<app-slug>.html`.
2. Replace every bracketed placeholder with details verified against that app's actual code, permissions, SDKs, data flows, retention and sharing.
3. Add `privacyPolicyUrl: "privacy/<app-slug>.html"` to that app's object in `apps.js`.
4. Link to the same URL from that app's detail page.
5. Enter that app-specific URL in its Google Play Console listing.

Example catalogue fields:
```js
detailsUrl: "my-app.html",
privacyPolicyUrl: "privacy/my-app.html",
playStoreUrl: "https://play.google.com/store/apps/details?id=your.package.name"
```

Do not reuse the Clash Upgrade Alerts policy for unrelated apps without independently verifying and rewriting it.
