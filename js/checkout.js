// ======================================
// CARDSKAD - CHECKOUT SYSTEM 2.0
// ======================================


// ======================================
// 1. ÉLÉMENTS HTML
// ======================================

const cartItemsContainer = document.getElementById("cart-items");

const emptyCart = document.getElementById("empty-cart");

const subtotalElement = document.getElementById("subtotal");

const totalElement = document.getElementById("total");

const cartItemsCount = document.getElementById("cart-items-count");

const whatsappButton = document.getElementById("whatsapp-order");

const customerNameInput = document.getElementById("customer-name");

const customerPhoneInput = document.getElementById("customer-phone");


// ======================================
// 2. FORMATAGE SÉCURISÉ
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// ======================================
// 3. AFFICHER LE PANIER
// ======================================

function displayCart() {

    if (!cartItemsContainer) return;

    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    let subtotal = 0;

    let totalQuantity = 0;


    // PANIER VIDE

    if (cart.length === 0) {

        if (emptyCart) {
            emptyCart.classList.add("show");
        }

        if (whatsappButton) {
            whatsappButton.disabled = true;
            whatsappButton.style.opacity = ".5";
            whatsappButton.style.cursor = "not-allowed";
        }

        if (subtotalElement) {
            subtotalElement.textContent = "0 FCFA";
        }

        if (totalElement) {
            totalElement.textContent = "0 FCFA";
        }

        if (cartItemsCount) {
            cartItemsCount.textContent = "0 article";
        }

        return;

    }


    // PANIER REMPLI

    if (emptyCart) {
        emptyCart.classList.remove("show");
    }

    if (whatsappButton) {
        whatsappButton.disabled = false;
        whatsappButton.style.opacity = "1";
        whatsappButton.style.cursor = "pointer";
    }


    // AFFICHAGE DES PRODUITS

    cart.forEach(item => {

        const product = getProductById(item.id);

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;

        totalQuantity += item.quantity;


        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div class="cart-item-image">

                ${escapeHTML(product.emoji || "🎁")}

            </div>

            <div class="cart-item-info">

                <h3>${escapeHTML(product.name)}</h3>

                <p>Valeur : ${escapeHTML(product.value)}</p>

                <div class="cart-item-price">

                    ${formatPrice(itemTotal)}

                </div>

                <div class="quantity-controls">

                    <button
                        type="button"
                        data-action="minus"
                        data-id="${product.id}"
                        aria-label="Diminuer la quantité"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        data-action="plus"
                        data-id="${product.id}"
                        aria-label="Augmenter la quantité"
                    >
                        +
                    </button>

                </div>

                <button
                    type="button"
                    class="remove-item"
                    data-action="remove"
                    data-id="${product.id}"
                >
                    Supprimer
                </button>

            </div>

        `;

        cartItemsContainer.appendChild(cartItem);

    });


    // ACTUALISATION DES TOTAUX

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(subtotal);
    }

    if (cartItemsCount) {

        cartItemsCount.textContent =
            totalQuantity +
            (totalQuantity > 1 ? " articles" : " article");

    }

}


// ======================================
// 4. GESTION DES QUANTITÉS
// ======================================

document.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    if (!cartItemsContainer || !cartItemsContainer.contains(button)) {
        return;
    }

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    const cart = getCart();

    const item = cart.find(product => product.id === productId);

    if (!item) return;


    // AUGMENTER

    if (action === "plus") {

        updateCartQuantity(
            productId,
            item.quantity + 1
        );

    }


    // DIMINUER

    else if (action === "minus") {

        updateCartQuantity(
            productId,
            item.quantity - 1
        );

    }


    // SUPPRIMER

    else if (action === "remove") {

        removeFromCart(productId);

    }

    displayCart();

});


// ======================================
// 5. VALIDATION CLIENT
// ======================================

function validateCustomer() {

    const customerName = customerNameInput.value.trim();

    const customerPhone = customerPhoneInput.value.trim();

    if (customerName.length < 2) {

        alert("Veuillez saisir un nom valide.");

        customerNameInput.focus();

        return null;

    }

    const phoneDigits = customerPhone.replace(/\D/g, "");

    if (phoneDigits.length < 8 || phoneDigits.length > 15) {

        alert("Veuillez saisir un numéro WhatsApp valide.");

        customerPhoneInput.focus();

        return null;

    }

    return {

        name: customerName,

        phone: customerPhone

    };

}


// ======================================
// 6. CRÉER LE MESSAGE WHATSAPP
// ======================================

function generateWhatsAppMessage(customer, cart) {

    let message = "Bonjour CARDSKAD ! 👋\n\n";

    message += "Je souhaite passer une commande.\n\n";

    message += "👤 INFORMATIONS CLIENT\n";

    message += "Nom : " + customer.name + "\n";

    message += "WhatsApp : " + customer.phone + "\n\n";

    message += "🛒 DÉTAILS DE LA COMMANDE\n";


    let total = 0;

    cart.forEach(item => {

        const product = getProductById(item.id);

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        message += "\n";

        message += "🎁 " + product.name + "\n";

        message += "Valeur : " + product.value + "\n";

        message += "Quantité : " + item.quantity + "\n";

        message += "Prix : " + formatPrice(itemTotal) + "\n";

    });


    message += "\n━━━━━━━━━━━━━━━━\n";

    message += "💰 TOTAL : " + formatPrice(total) + "\n";

    message += "━━━━━━━━━━━━━━━━\n\n";

    message += "Merci de me communiquer les modalités de paiement et de livraison de mes codes.";

    return message;

}


// ======================================
// 7. COMMANDER SUR WHATSAPP
// ======================================

if (whatsappButton) {

    whatsappButton.addEventListener("click", event => {

        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {

            alert("Votre panier est vide.");

            return;

        }


        // VALIDATION CLIENT

        const customer = validateCustomer();

        if (!customer) return;


        // GÉNÉRATION DU MESSAGE

        const message = generateWhatsAppMessage(
            customer,
            cart
        );


        // OUVERTURE WHATSAPP

        const whatsappURL =
            "https://wa.me/24177441133?text=" +
            encodeURIComponent(message);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}


// ======================================
// 8. SYNCHRONISATION DU PANIER
// ======================================

document.addEventListener("cardskad:cart-updated", () => {

    displayCart();

});

window.addEventListener("storage", event => {

    if (event.key === "cardskad_cart") {

        displayCart();

    }

});


// ======================================
// 9. INITIALISATION
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    displayCart();

});