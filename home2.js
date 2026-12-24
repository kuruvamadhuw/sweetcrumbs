
/* =====================================
   HOME 2 JAVASCRIPT
===================================== */


/* =====================================
   HOME DROPDOWN
===================================== */

const homeOptions = document.querySelector(".home-options");

document.addEventListener("click", function (event) {

    if (homeOptions && !homeOptions.contains(event.target)) {
        homeOptions.removeAttribute("open");
    }

});


/* =====================================
   CLOSE DROPDOWN AFTER SELECTING A PAGE
===================================== */

const homeSubmenuLinks = document.querySelectorAll(".home-submenu a");

homeSubmenuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (homeOptions) {
            homeOptions.removeAttribute("open");
        }

    });

});


/* =====================================
   SECTION SCROLL ANIMATION
===================================== */

const animatedCards = document.querySelectorAll(".animate-card");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-card");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    animatedCards.forEach(function (card) {
        observer.observe(card);
    });

} else {

    animatedCards.forEach(function (card) {
        card.classList.add("show-card");
    });

}
