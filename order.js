
 // =====================================
 // ORDER FORM VALIDATION
 // =====================================

const orderForm = document.getElementById("orderForm");

const orderMessage = document.getElementById("orderMessage");

const deliveryDate = document.getElementById("deliveryDate");

// =====================================
// AUTO SELECT PRODUCT FROM PRODUCTS PAGE
// =====================================

const urlParams = new URLSearchParams(window.location.search);

const selectedProduct = urlParams.get("product");

const productSelect = document.getElementById("product");

if (selectedProduct && productSelect) {
    productSelect.value = selectedProduct;
}

// =====================================
// SET MINIMUM DELIVERY DATE AS TODAY
// =====================================

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

if (deliveryDate) {
    deliveryDate.min = localDate;
}

// =====================================
// FORM SUBMISSION
// =====================================

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const email = document.getElementById("email").value.trim();

        const product = document.getElementById("product").value;

        const quantity = document.getElementById("quantity").value;

        const date = document.getElementById("deliveryDate").value;

        const address = document.getElementById("address").value.trim();

        const payment = document.getElementById("payment").value;

        const delivery = document.querySelector(
            'input[name="delivery"]:checked'
        );

        // PHONE VALIDATION

        if (!/^[0-9]{10}$/.test(phone)) {

            orderMessage.textContent =
                "Please enter a valid 10-digit phone number.";

            orderMessage.className = "order-message error";

            return;
        }

        // DELIVERY VALIDATION

        if (!delivery) {

            orderMessage.textContent =
                "Please select a delivery option.";

            orderMessage.className = "order-message error";

            return;
        }

        // ADDRESS VALIDATION

        if (delivery.value === "Home Delivery" && !address) {

            orderMessage.textContent =
                "Please enter your delivery address.";

            orderMessage.className = "order-message error";

            return;
        }

        // SUCCESS MESSAGE

        orderMessage.textContent =
            "Thank you, " + name +
            "! Your demo order for " + quantity +
            " " + product + "(s) has been submitted successfully.";

        orderMessage.className = "order-message success";

        // DISPLAY ORDER DETAILS IN CONSOLE

        console.log({

            name,
            phone,
            email,
            product,
            quantity,
            date,
            delivery: delivery.value,
            address,
            payment

        });

        // RESET FORM

        orderForm.reset();

        deliveryDate.min = localDate;

    });

}