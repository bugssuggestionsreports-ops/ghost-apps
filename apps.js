// Add an app object here when a new release is ready to be showcased.
const GHOST_APPS = [
  {
    id: "clash-upgrade-alerts",
    name: "Clash Upgrade Alerts",
    category: "Game Utility",
    description: "Track upgrades, timers and key events with smart alerts.",
    icon: "./apps/clash-upgrade-alerts/assets/clash_app_icon.png?v=3",
    detailsUrl: "./apps/clash-upgrade-alerts/index.html",
    privacyPolicyUrl: "./apps/clash-upgrade-alerts/privacy/privacy-policy.html",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.ghost.clashupgradealerts"
  },
  {
    id: "calendar-and-tasks",
    name: "Calendar & Tasks",
    category: "Productivity",
    description: "Organize events, tasks and reminders with calendar views, widgets and optional Google Drive backup.",
    icon: "./apps/calendar-and-tasks/assets/calendar-tasks-icon.webp",
    detailsUrl: "./apps/calendar-and-tasks/index.html",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.ghost.calendarandtasks"
  }
];

function appCard(app) {
  return `
    <article class="app-card">
      <div class="app-card-top">
        <a class="app-icon-link" href="${app.detailsUrl}" aria-label="View ${app.name} details">
          <img class="app-icon" src="${app.icon}" alt="${app.name} app icon">
        </a>
        <div class="app-card-heading">
          <h3>${app.name}</h3>
          <span class="app-category">${app.category}</span>
        </div>
      </div>
      <p class="app-description">${app.description}</p>
      <div class="app-card-actions">
        <a class="button button-card-outline" href="${app.detailsUrl}">View Details</a>
        ${app.playStoreUrl ? `<a class="button button-card-primary" href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer"><span class="play-triangle">▶</span> Google Play</a>` : `<span class="app-coming-soon">${app.status || "Coming soon"}</span>`}
      </div>
    </article>`;
}

function emptyCard() {
  return `
    <article class="app-card app-card-empty" aria-label="Future app placeholder">
      <span class="empty-plus">+</span>
      <span class="empty-label">Coming Soon</span>
    </article>`;
}

const grid = document.getElementById("apps-grid");
if (grid) {
  grid.innerHTML = GHOST_APPS.map(appCard).join("") + emptyCard() + emptyCard() + emptyCard();
}
