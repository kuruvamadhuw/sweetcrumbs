
// =====================================
// DARK MODE BUTTON
// =====================================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const icon = themeBtn.querySelector("i");

        if (icon) {
            if (document.body.classList.contains("dark")) {
                icon.classList.replace("fa-sun", "fa-moon");
            } else {
                icon.classList.replace("fa-moon", "fa-sun");
            }
        }
    });
}


// =====================================
// RTL BUTTON
// =====================================

const rtlBtn = document.getElementById("rtlBtn");

if (rtlBtn) {
    rtlBtn.addEventListener("click", function () {

        document.body.classList.toggle("rtl");

        if (document.body.classList.contains("rtl")) {
            document.documentElement.setAttribute("dir", "rtl");
        } else {
            document.documentElement.setAttribute("dir", "ltr");
        }
    });
}
