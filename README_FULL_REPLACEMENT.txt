GHOST_ WEBSITE — COMPLETE REPLACEMENT PACKAGE

This ZIP contains the complete published website file set, including the original image assets, all HTML/CSS/JavaScript, the two supplied Closed Testing Guide screenshots, and a GitHub Pages deployment workflow.

INSTALL:
1. Download and extract this ZIP.
2. In the GitHub repository bugssuggestionsreports-ops/ghost-apps, replace the repository's website files with the contents of this ZIP.
3. Keep the .github/workflows/pages.yml file and the assets folder.
4. Commit the changes to the main branch.
5. Wait for the GitHub Pages workflow to finish, then open:
   https://bugssuggestionsreports-ops.github.io/ghost-apps/

INCLUDED UPDATES:
- Step 1 and Step 2 instructions are on the left; the exact supplied screenshots are on the right.
- Step 3 and the testing instructions remain present.
- The brand badge says "Indie developer".
- Google Play buttons on app cards use a light-green style.
- Clash Upgrade Alerts has its own privacy policy at:
  privacy/clash-upgrade-alerts.html
- privacy/TEMPLATE.html is included for future app-specific policies.
- The old privacy.html URL redirects to the Clash Upgrade Alerts policy.
- Mobile menu behaviour is retained through theme.js.

Before publishing a future app, create its own privacy policy and ensure the policy matches that app's actual data collection, permissions, SDKs and data handling.


LATEST CLASH UPGRADE ALERTS PAGE UPDATE:
- Section 02 is now a compact, independently collapsible Features and Notification Guide. Each feature and notification topic has its own expandable row.
- Section 03 contains the complete nine-image app screenshot gallery. All nine screenshot assets are retained unchanged.
- Existing homepage, navigation, privacy policy, testing guide, and other site files are retained in this package.

POWERSHELL COMMANDS (run inside your local ghost-apps repository folder after extracting this ZIP over it):

git add -A
git commit -m "Add collapsible features and notification guide"
git push origin main

If Git reports that your author identity is unknown, configure it once using your GitHub account name and email:
git config --global user.name "Your GitHub Name"
git config --global user.email "your-github-email@example.com"
Then run the three git commands above again.
