// ==========================================
// CARDSKAD - APPLICATION
// VERSION 5.0
// ==========================================


// ==========================================
// VÉRIFICATION DE LA BASE DE DONNÉES
// ==========================================

if (typeof products === "undefined" || !Array.isArray(products)) {

    console.error(
        "CARDSKAD : impossible de charger js/products.js."
    );

}


// ==========================================
// FORMATAGE DES PRIX
// ==========================================

function getFormattedPrice(price) {

    if (typeof formatPrice === "function") {
        return formatPrice(price);
    }

    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";

}


// ==========================================
// NOTIFICATIONS
// ==========================================

function showNotification(message) {

    let notification = document.getElementById(
        "cardskad-notification"
    );

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "cardskad-notification";

        notification.setAttribute("role", "status");

        notification.setAttribute("aria-live", "polite");

        notification.style.cssText = `
            position: fixed;
            bottom: 25px;
            right: 25px;
            z-index: 99999;
            padding: 16px 22px;
            background: #20172f;
            color: white;
            border: 1px solid #8b5cf6;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 10px 35px rgba(0,0,0,.4);
            opacity: 0;
            transform: translateY(15px);
            transition: .3s ease;
        `;

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.style.opacity = "1";

    notification.style.transform = "translateY(0)";

    clearTimeout(notification.hideTimeout);

    notification.hideTimeout = setTimeout(() => {

        notification.style.opacity = "0";

        notification.style.transform = "translateY(15px)";

    }, 2500);

}


// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");


function closeMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Ouvrir le menu");

}


function openMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("open");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Fermer le menu");

}


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        if (navLinks.classList.contains("open")) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    });


    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });


    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMobileMenu();

        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 650) {

            closeMobileMenu();

        }

    });

}


// ==========================================
// REDIRECTION VERS UNE FICHE PRODUIT
// ==========================================

function openProduct(productId) {

    const product = products.find(
        item => Number(item.id) === Number(productId)
    );

    if (!product) {

        showNotification("Produit introuvable.");

        console.error("Produit introuvable :", productId);

        return;

    }

    window.location.href = `product.html?id=${product.id}`;

}


// ==========================================
// IMAGES DES CARTES
// ==========================================

function createProductImage(product, className = "") {

    const imagePath = product.image || "";

    const emoji = product.emoji || "🎁";

    if (!imagePath) {

        return `
            <div class="${className} product-image-fallback">
                ${emoji}
            </div>
        `;

    }

    return `
        <div class="${className} product-image-wrapper">

            <img
                src="${imagePath}"
                alt="${product.name} ${product.value}"
                loading="lazy"
                decoding="async"
                onerror="
                    this.style.display='none';
                    this.nextElementSibling.style.display='flex';
                "
            >

            <span
                class="product-image-fallback"
                style="display:none"
                aria-hidden="true"
            >
                ${emoji}
            </span>

        </div>
    `;

}


// ==========================================
// CRÉATION DES CARTES DE LA BOUTIQUE
// ==========================================

function createProductCard(product) {

    return `

        <article class="shop-product">

            <div
                class="shop-product-image ${product.category}"
                data-open-product="${product.id}"
                role="link"
                tabindex="0"
                aria-label="Voir ${product.name} ${product.value}"
            >

                ${createProductImage(
                    product,
                    "shop-card-visual"
                )}

            </div>


            <div class="shop-product-info">

                <span class="shop-product-category">
                    ${product.category.toUpperCase()}
                </span>

                <h3>
                    ${product.name} - ${product.value}
                </h3>

                <p class="shop-product-description">
                    ${product.description || ""}
                </p>

                <span class="shop-product-region">
                    ${product.region || ""}
                </span>

                <div class="shop-product-price">
                    ${getFormattedPrice(product.price)}
                </div>


                <div class="product-actions">

                    <button
                        class="add-cart-btn"
                        data-id="${product.id}"
                        type="button"
                    >
                        Ajouter
                    </button>

                    <button
                        class="buy-now-btn"
                        data-id="${product.id}"
                        type="button"
                    >
                        Acheter
                    </button>

                </div>


                <a
                    class="product-details-link"
                    href="product.html?id=${product.id}"
                >
                    Voir les détails →
                </a>

            </div>

        </article>

    `;

}


// ==========================================
// ÉLÉMENTS DE LA BOUTIQUE
// ==========================================

const shopContainer = document.getElementById("shop-products");

const searchInput = document.getElementById("product-search");

const productCount = document.getElementById("product-count");

const emptyState = document.getElementById("empty-state");

const clearSearchButton = document.getElementById("clear-search");

const activeFilterLabel = document.getElementById("active-filter-label");

const filterButtons = document.querySelectorAll(".filter-btn");

const resetFiltersButton = document.getElementById("reset-filters");

const emptyResetButton = document.getElementById("empty-reset");


let activeCategory = "all";


// ==========================================
// CATÉGORIES
// ==========================================

const categoryLabels = {

    all: "Tous les produits",

    playstation: "Cartes PlayStation",

    apple: "Cartes Apple",

    roblox: "Cartes Roblox",

    xbox: "Cartes Xbox",

    steam: "Cartes Steam",

    entertainment: "Divertissement"

};


// ==========================================
// AFFICHAGE DE LA BOUTIQUE
// ==========================================

function displayProducts() {

    if (!shopContainer) return;

    if (typeof products === "undefined" || !Array.isArray(products)) {

        shopContainer.innerHTML = `
            <p class="shop-error">
                Impossible de charger les produits.
                Vérifiez le fichier js/products.js.
            </p>
        `;

        if (productCount) {

            productCount.textContent = "Erreur de chargement";

        }

        return;

    }


    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";


    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;


        const searchableText = [

            product.name,

            product.category,

            product.value,

            product.description,

            product.region

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(search);


        return matchesCategory && matchesSearch;

    });


    shopContainer.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join("");


    if (productCount) {

        productCount.textContent =
            `${filteredProducts.length} produit(s) disponible(s)`;

    }


    if (emptyState) {

        emptyState.classList.toggle(
            "show",
            filteredProducts.length === 0
        );

    }

}


// ==========================================
// CHANGEMENT DE CATÉGORIE
// ==========================================

function updateCategory(category) {

    if (!categoryLabels[category]) {

        category = "all";

    }

    activeCategory = category;


    filterButtons.forEach(button => {

        const isActive =
            button.dataset.category === category;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });


    if (activeFilterLabel) {

        activeFilterLabel.textContent =
            categoryLabels[category];

    }


    displayProducts();

}


// ==========================================
// FILTRES
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        updateCategory(
            button.dataset.category || "all"
        );

    });

});


// ==========================================
// RECHERCHE
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", () => {

        if (clearSearchButton) {

            clearSearchButton.hidden =
                searchInput.value.length === 0;

        }

        displayProducts();

    });

}


// ==========================================
// EFFACER LA RECHERCHE
// ==========================================

if (clearSearchButton) {

    clearSearchButton.addEventListener("click", () => {

        if (!searchInput) return;

        searchInput.value = "";

        clearSearchButton.hidden = true;

        displayProducts();

        searchInput.focus();

    });

}


// ==========================================
// RÉINITIALISER LA BOUTIQUE
// ==========================================

function resetShopFilters() {

    if (searchInput) {

        searchInput.value = "";

    }

    if (clearSearchButton) {

        clearSearchButton.hidden = true;

    }

    updateCategory("all");


    const url = new URL(window.location.href);

    url.searchParams.delete("category");

    window.history.replaceState({}, "", url);

}


if (resetFiltersButton) {

    resetFiltersButton.addEventListener(
        "click",
        resetShopFilters
    );

}


if (emptyResetButton) {

    emptyResetButton.addEventListener(
        "click",
        resetShopFilters
    );

}


// ==========================================
// NAVIGATION DEPUIS LES VISUELS
// ==========================================

document.addEventListener("click", event => {

    const visual = event.target.closest("[data-open-product]");

    if (!visual) return;

    openProduct(visual.dataset.openProduct);

});


document.addEventListener("keydown", event => {

    const visual = event.target.closest("[data-open-product]");

    if (!visual) return;

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openProduct(visual.dataset.openProduct);

    }

});


// ==========================================
// AJOUT AU PANIER
// ==========================================

function addProductToCart(productId) {

    if (typeof addToCart !== "function") {

        console.error("La fonction addToCart est introuvable.");

        showNotification("Erreur : panier indisponible.");

        return false;

    }


    const product = products.find(
        item => Number(item.id) === Number(productId)
    );


    if (!product) {

        showNotification("Produit introuvable.");

        return false;

    }


    addToCart(Number(product.id));

    return true;

}


// ==========================================
// ACTIONS DES CARTES DE LA BOUTIQUE
// ==========================================

document.addEventListener("click", event => {

    const addButton = event.target.closest(".add-cart-btn");

    const buyButton = event.target.closest(".buy-now-btn");


    if (addButton) {

        const success = addProductToCart(addButton.dataset.id);

        if (success) {

            showNotification("✓ Produit ajouté au panier");

        }

    }


    if (buyButton) {

        const success = addProductToCart(buyButton.dataset.id);

        if (success) {

            window.location.href = "checkout.html";

        }

    }

});


// ==========================================
// PRODUITS VEDETTES DE L'ACCUEIL
// ==========================================

const featuredContainer = document.getElementById("featured-products");


function displayFeaturedProducts() {

    if (!featuredContainer) return;

    if (typeof products === "undefined" || !Array.isArray(products)) {

        featuredContainer.innerHTML = `
            <p>Impossible de charger les produits.</p>
        `;

        return;

    }


    const featuredProducts = products.filter(
        product => product.featured
    );


    if (featuredProducts.length === 0) {

        featuredContainer.innerHTML = `
            <p>Aucun produit vedette disponible.</p>
        `;

        return;

    }


    featuredContainer.innerHTML = featuredProducts
        .slice(0, 4)
        .map(product => `

            <article class="product-card">

                <div
                    class="product-image"
                    data-open-product="${product.id}"
                    role="link"
                    tabindex="0"
                    aria-label="Voir ${product.name} ${product.value}"
                >

                    ${createProductImage(
                        product,
                        "home-card-visual"
                    )}

                </div>


                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${product.value}
                    </p>

                    <div class="product-price">
                        ${getFormattedPrice(product.price)}
                    </div>


                    <button
                        class="product-buy"
                        data-id="${product.id}"
                        type="button"
                    >
                        Ajouter au panier
                    </button>


                    <a
                        href="product.html?id=${product.id}"
                        class="product-details-link"
                    >
                        Voir les détails →
                    </a>

                </div>

            </article>

        `)
        .join("");

}


displayFeaturedProducts();


// ==========================================
// AJOUT AU PANIER DEPUIS L'ACCUEIL
// ==========================================

document.addEventListener("click", event => {

    const button = event.target.closest(".product-buy");

    if (!button) return;

    const success = addProductToCart(button.dataset.id);

    if (success) {

        showNotification("✓ Produit ajouté au panier");

    }

});


// ==========================================
// FILTRE INITIAL DEPUIS L'URL
// ==========================================

const initialCategory = new URLSearchParams(
    window.location.search
).get("category");


if (initialCategory && categoryLabels[initialCategory]) {

    updateCategory(initialCategory);

} else {

    updateCategory("all");

}


// ==========================================
// INITIALISATION FINALE
// ==========================================

displayProducts();

console.log("CARDSKAD APP VERSION 5.0 chargée.");

console.log(
    "Nombre de produits disponibles :",
    typeof products !== "undefined" && Array.isArray(products)
        ? products.length
        : 0
);