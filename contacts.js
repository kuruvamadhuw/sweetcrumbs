
/* =====================================
   CONTACTS PAGE JAVASCRIPT
===================================== */

// Update footer year automatically

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} Sweet Crumbs. All Rights Reserved.`;
}


// =====================================
// CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !subject || !message) {
            formMessage.textContent = "Please fill in all the fields.";
            formMessage.style.color = "#c0392b";
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            formMessage.textContent =
                "Please enter a valid 10-digit phone number.";
            formMessage.style.color = "#c0392b";
            return;
        }

        formMessage.textContent =
            "Thank you! Your form is valid. Please connect a backend or email service to send your message.";

        formMessage.style.color = "#287a45";

        contactForm.reset();
    });
}
