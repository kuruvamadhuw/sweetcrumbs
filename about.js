
// =====================================
// ABOUT PAGE JAVASCRIPT
// =====================================

// Update copyright year automatically

const yearElement = document.querySelector(".copyright");

if (yearElement) {
    yearElement.innerHTML =
        `© ${new Date().getFullYear()} Sweet Crumbs. All Rights Reserved.`;
}
