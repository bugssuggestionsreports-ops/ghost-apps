# App folders

Each published app has its own folder. Keep its detail page, closed-testing page (if applicable), legal pages, app-specific CSS, and images together. Shared site navigation, homepage, global styles, and shared assets remain at the repository root.

- `clash-upgrade-alerts/` — Clash Upgrade Alerts app pages, assets, and legal pages.
- `calendar-and-tasks/` — Calendar & Tasks app pages, closed-testing guide, assets, styles, and legal pages.

To add another app, create `apps/<app-id>/` and put its `index.html`, app assets, app styles, and `privacy/` pages there. Then add its card and details URL in the root `apps.js`.
