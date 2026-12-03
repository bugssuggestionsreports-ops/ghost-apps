IMAGE ASSET DISPLAY FIX
=======================

This package explicitly includes these image files:
- assets/ghost-mark.png
- assets/clash_app_icon.png
- assets/clash-feature-showcase.webp

The HTML and JavaScript now use explicit ./assets/ paths with a cache-busting
version query. The CSS forces the Ghost mark, app icon and feature artwork to
display at explicit dimensions and prevents them from being hidden or collapsed.

INSTALL:
1. Extract all files to the root of the GitHub repository.
2. Ensure the three image files remain inside the assets folder.
3. Commit and push the complete extracted contents to the main branch.
4. After deployment, hard-refresh the website (Ctrl + F5) or clear the site cache.

Do not upload only the HTML/CSS files. The assets folder is required.
