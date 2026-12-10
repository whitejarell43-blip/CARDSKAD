// ======================================
// CARDSKAD - SHOPPING CART 2.0
// ======================================

const CART_STORAGE_KEY = "cardskad_cart";


// ======================================
// 1. RÉCUPÉRER LE PANIER
// ======================================

function getCart() {

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        if (!savedCart) {
            return [];
        }

        const cart = JSON.parse(savedCart);

        if (!Array.isArray(cart)) {
            return [];
        }

        return cart
            .filter(item => {

                return (
                    item &&
                    Number.isInteger(Number(item.id)) &&
                    Number(item.id) > 0 &&
                    Number.isInteger(Number(item.quantity)) &&
                    Number(item.quantity) > 0 &&
                    typeof getProductById === "function" &&
                    getProductById(item.id)
                );

            })
            .map(item => ({

                id: Number(item.id),

                quantity: Number(item.quantity)

            }));

    } catch (error) {

        console.error("Erreur de lecture du panier :", error);

        return [];

    }

}


// ======================================
// 2. SAUVEGARDER LE PANIER
// ======================================

function saveCart(cart) {

    if (!Array.isArray(cart)) {
        return;
    }

    const cleanCart = cart
        .filter(item => {

            return (
                item &&
                Number.isInteger(Number(item.id)) &&
                Number(item.id) > 0 &&
                Number.isInteger(Number(item.quantity)) &&
                Number(item.quantity) > 0 &&
                typeof getProductById === "function" &&
                getProductById(item.id)
            );

        })
        .map(item => ({

            id: Number(item.id),

            quantity: Number(item.quantity)

        }));

    try {

        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cleanCart)
        );

        updateCartCount();

        document.dispatchEvent(
            new CustomEvent("cardskad:cart-updated", {
                detail: {
                    cart: cleanCart
                }
            })
        );

    } catch (error) {

        console.error("Impossible de sauvegarder le panier :", error);

        showCartMessage(
            "Impossible de sauvegarder le panier."
        );

    }

}


// ======================================
// 3. AJOUTER UN PRODUIT
// ======================================

function addToCart(productId) {

    if (typeof getProductById !== "function") {
        console.error("La fonction getProductById est introuvable.");
        return;
    }

    const product = getProductById(productId);

    if (!product) {

        showCartMessage("Ce produit n'existe pas.");

        return;

    }

    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            id: product.id,

            quantity: 1

        });

    }

    saveCart(cart);

    showCartMessage("Produit ajouté au panier !");

}


// ======================================
// 4. MODIFIER UNE QUANTITÉ
// ======================================

function updateCartQuantity(productId, quantity) {

    const id = Number(productId);

    const newQuantity = Math.floor(Number(quantity));

    if (!Number.isInteger(id) || id <= 0) {
        return;
    }

    const cart = getCart();

    const product = cart.find(item => item.id === id);

    if (!product) {
        return;
    }

    if (!Number.isFinite(newQuantity) || newQuantity <= 0) {

        removeFromCart(id);

        return;

    }

    product.quantity = newQuantity;

    saveCart(cart);

}


// ======================================
// 5. SUPPRIMER UN PRODUIT
// ======================================

function removeFromCart(productId) {

    const id = Number(productId);

    const cart = getCart().filter(
        item => item.id !== id
    );

    saveCart(cart);

}


// ======================================
// 6. VIDER LE PANIER
// ======================================

function clearCart() {

    saveCart([]);

}


// ======================================
// 7. COMPTER LES PRODUITS
// ======================================

function getCartTotalQuantity() {

    const cart = getCart();

    return cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

}


// ======================================
// 8. CALCULER LE TOTAL
// ======================================

function getCartTotalPrice() {

    const cart = getCart();

    if (typeof getProductById !== "function") {
        return 0;
    }

    return cart.reduce((total, item) => {

        const product = getProductById(item.id);

        if (!product) {
            return total;
        }

        return total + (product.price * item.quantity);

    }, 0);

}


// ======================================
// 9. ACTUALISER LE COMPTEUR
// ======================================

function updateCartCount() {

    const total = getCartTotalQuantity();

    document.querySelectorAll("#cart-count").forEach(element => {

        element.textContent = total;

    });

}


// ======================================
// 10. MESSAGE DU PANIER
// ======================================

function showCartMessage(message) {

    if (typeof showNotification === "function") {

        showNotification(message);

    } else {

        alert(message);

    }

}


// ======================================
// 11. SYNCHRONISATION ENTRE LES ONGLETS
// ======================================

window.addEventListener("storage", event => {

    if (event.key === CART_STORAGE_KEY) {

        updateCartCount();

    }

});


// ======================================
// 12. INITIALISATION
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

});