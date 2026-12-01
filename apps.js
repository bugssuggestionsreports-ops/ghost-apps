// Add new apps to this array to automatically display them on the Ghost Apps home page.
const GHOST_APPS = [
  {
    id: "clash-upgrade-alert",
    name: "Clash Upgrade Alert",
    tagline: "Track CoC upgrades, builder timers, wars & helper cycles with smart alerts.",
    icon: "assets/clash_app_icon.png",
    detailsUrl: "clash-upgrade-alert.html",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.ghost.clashupgradealerts"
  }
];

function renderHeader(activePage) {
  const header = document.getElementById("site-header");
  if (!header) return;
  const links = [
    { id: "home", label: "Apps", href: "index.html" },
    { id: "testers", label: "Testers", href: "testers.html" },
    { id: "privacy", label: "Privacy Policy", href: "privacy.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];
  header.innerHTML = `
    <div class="container nav-inner">
      <a href="index.html" class="brand">
        <img src="assets/ghost_apps_logo.jpg" alt="Ghost Apps Logo" />
        <span>
          Ghost Apps
          <span class="brand-sub">Developer: Ghost_Apps</span>
        </span>
      </a>
      <button class="menu-toggle" aria-label="Toggle menu" onclick="document.getElementById('nav-links').classList.toggle('open')">☰</button>
      <nav id="nav-links" class="nav-links">
        ${links.map(l => `<a href="${l.href}" class="${activePage === l.id ? "active" : ""}">${l.label}</a>`).join("")}
      </nav>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.innerHTML = `
    <div class="container footer-inner">
      <div>© 2026 <strong>Ghost_Apps</strong> — Ghost Apps Studio</div>
      <div class="footer-links">
        <a href="testers.html">Testers</a>
        <a href="privacy.html">Privacy Policy &amp; Disclaimer</a>
        <a href="mailto:bugs.suggestions.reports@gmail.com">bugs.suggestions.reports@gmail.com</a>
      </div>
    </div>
  `;
}

function renderAppsGrid() {
  const grid = document.getElementById("apps-grid");
  if (!grid) return;
  const cardsHtml = GHOST_APPS.map(app => `
    <article class="app-card">
      <a href="${app.detailsUrl}" class="app-icon-link" title="View ${app.name} details">
        <img src="${app.icon}" alt="${app.name} Icon" class="app-icon" />
      </a>
      <h3><a href="${app.detailsUrl}">${app.name}</a></h3>
      <p>${app.tagline}</p>
      <div class="card-actions">
        <a href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-play">
          ▶ Get on Google Play
        </a>
        <a href="${app.detailsUrl}" class="btn btn-secondary">
          App Details
        </a>
      </div>
    </article>
  `).join("");

  const comingSoonHtml = `
    <article class="app-card app-card-placeholder">
      <h3>More Apps Coming Soon</h3>
      <p>New apps by Ghost_Apps will appear here.</p>
    </article>
  `;

  grid.innerHTML = cardsHtml + comingSoonHtml;
}
