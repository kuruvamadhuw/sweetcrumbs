
// =====================================
// BLOGS PAGE JAVASCRIPT
// =====================================

// Update footer year automatically

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} Sweet Crumbs. All Rights Reserved.`;
}
