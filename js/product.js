// ==========================================
// CARDSKAD - PRODUCT SYSTEM 2.0
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const productContent = document.getElementById("product-content");

    if (!productContent) return;

    const params = new URLSearchParams(window.location.search);

    const productId = params.get("id");

    const product = getProductById(productId);


    // ======================================
    // CHECK PRODUCT
    // ======================================

    if (!product) {

        productContent.innerHTML = `
            <div class="product-error">
                <h2>Produit introuvable</h2>
                <p>Cette carte cadeau n'existe pas ou n'est plus disponible.</p>
                <a href="shop.html">Retour à la boutique</a>
            </div>
        `;

        return;
    }


    // ======================================
    // PRODUCT ELEMENTS
    // ======================================

    const productName = document.getElementById("product-name");
    const productDescription = document.getElementById("product-description");
    const productPrice = document.getElementById("product-price");

    const productEmoji = document.getElementById("product-emoji");
    const productImage = document.getElementById("product-image");

    const productValue = document.getElementById("visual-product-value");
    const visualName = document.getElementById("visual-product-name");

    const productCategory = document.getElementById("product-category");
    const breadcrumb = document.getElementById("breadcrumb-product");

    const imageCard = document.getElementById("product-image-card");

    const compatibilityText = document.getElementById("compatibility-text");

    const denominationOptions = document.getElementById("denomination-options");

    const addCartButton = document.getElementById("add-cart-button");


    // ======================================
    // CATEGORY NAMES
    // ======================================

    const categoryNames = {

        playstation: "PlayStation",
        apple: "Apple",
        roblox: "Roblox",
        xbox: "Xbox",
        steam: "Steam",
        entertainment: "Divertissement"

    };


    // ======================================
    // COMPATIBILITY
    // ======================================

    const compatibilityMessages = {

        playstation:
            "Vérifiez que la région de votre carte PlayStation correspond exactement à celle de votre compte PSN.",

        apple:
            "Vérifiez que le pays de votre identifiant Apple correspond à la région de votre carte.",

        roblox:
            "Vérifiez les conditions d'utilisation et la disponibilité de cette carte Roblox dans votre pays.",

        xbox:
            "Vérifiez que la région de votre compte Microsoft est compatible avec cette carte Xbox.",

        steam:
            "Vérifiez la devise et la région de votre portefeuille Steam avant de commander.",

        entertainment:
            "Vérifiez les conditions de disponibilité et la compatibilité de votre compte avec cette carte."

    };


    // ======================================
    // PRODUCT BACKGROUNDS
    // ======================================

    function getProductBackground(category) {

        const backgrounds = {

            playstation:
                "radial-gradient(circle at 80% 20%, rgba(37,99,235,.4), transparent 40%), linear-gradient(145deg,#101c46,#09090d)",

            apple:
                "radial-gradient(circle at 80% 20%, rgba(255,255,255,.15), transparent 40%), linear-gradient(145deg,#33333b,#09090d)",

            roblox:
                "radial-gradient(circle at 80% 20%, rgba(239,68,68,.3), transparent 40%), linear-gradient(145deg,#4a1010,#09090d)",

            xbox:
                "radial-gradient(circle at 80% 20%, rgba(34,197,94,.3), transparent 40%), linear-gradient(145deg,#10351d,#09090d)",

            steam:
                "radial-gradient(circle at 80% 20%, rgba(59,130,246,.3), transparent 40%), linear-gradient(145deg,#10243e,#09090d)",

            entertainment:
                "radial-gradient(circle at 80% 20%, rgba(139,92,246,.4), transparent 40%), linear-gradient(145deg,#241044,#09090d)"

        };

        return backgrounds[category] || backgrounds.playstation;

    }


    // ======================================
    // LOAD PRODUCT IMAGE
    // ======================================

    function loadProductImage(selectedProduct) {

        productEmoji.hidden = false;

        productImage.hidden = true;

        productImage.removeAttribute("src");

        if (!selectedProduct.image) return;

        productImage.alt =
            `${selectedProduct.name} ${selectedProduct.value}`;

        productImage.onload = () => {

            productImage.hidden = false;

            productEmoji.hidden = true;

        };

        productImage.onerror = () => {

            productImage.hidden = true;

            productEmoji.hidden = false;

        };

        productImage.src = selectedProduct.image;

    }


    // ======================================
    // DISPLAY PRODUCT
    // ======================================

    function displayProduct(selectedProduct) {

        productName.textContent = selectedProduct.name;

        productDescription.textContent =
            selectedProduct.description;

        productPrice.textContent =
            formatPrice(selectedProduct.price);

        productEmoji.textContent =
            selectedProduct.emoji;

        productValue.textContent =
            selectedProduct.value;

        visualName.textContent =
            selectedProduct.name;

        productCategory.textContent =
            categoryNames[selectedProduct.category] || "Carte cadeau";

        breadcrumb.textContent =
            `${selectedProduct.name} ${selectedProduct.value}`;

        compatibilityText.textContent =
            compatibilityMessages[selectedProduct.category] ||
            "Vérifiez la compatibilité de cette carte avec votre compte.";

        document.title =
            `${selectedProduct.name} ${selectedProduct.value} | CARDSKAD`;

        imageCard.style.background =
            getProductBackground(selectedProduct.category);

        addCartButton.dataset.productId =
            selectedProduct.id;

        loadProductImage(selectedProduct);

    }


    // ======================================
    // GET DENOMINATIONS
    // ======================================

    function getDenominations() {

        return products
            .filter(item => item.category === product.category)
            .sort((a, b) => a.price - b.price);

    }


    // ======================================
    // DISPLAY DENOMINATIONS
    // ======================================

    function displayDenominations() {

        const denominations = getDenominations();

        denominationOptions.innerHTML = "";

        denominations.forEach(item => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "denomination-button";

            if (item.id === product.id) {

                button.classList.add("active");

            }

            button.textContent = item.value;

            button.addEventListener("click", () => {

                window.location.href =
                    `product.html?id=${item.id}`;

            });

            denominationOptions.appendChild(button);

        });

    }


    // ======================================
    // RELATED PRODUCTS
    // ======================================

    function displayRelatedProducts() {

        const container =
            document.getElementById("related-products");

        if (!container) return;

        const related = products
            .filter(item => item.category !== product.category)
            .slice(0, 4);

        container.innerHTML = "";

        related.forEach(item => {

            const card = document.createElement("a");

            card.className = "related-card";

            card.href = `product.html?id=${item.id}`;

            const imageHTML = item.image
                ? `
                    <img
                        class="related-card-image"
                        src="${item.image}"
                        alt="${item.name}"
                        loading="lazy"
                        onerror="this.hidden=true;this.nextElementSibling.hidden=false;"
                    >
                    <div class="related-card-emoji" hidden>
                        ${item.emoji}
                    </div>
                `
                : `
                    <div class="related-card-emoji">
                        ${item.emoji}
                    </div>
                `;

            card.innerHTML = `

                ${imageHTML}

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <strong>
                    ${item.value} · ${formatPrice(item.price)}
                </strong>

            `;

            container.appendChild(card);

        });

    }


    // ======================================
    // ADD TO CART
    // ======================================

    addCartButton.addEventListener("click", () => {

        addToCart(product.id);

        addCartButton.textContent = "✓ Ajouté au panier";

        addCartButton.style.background = "#16a34a";

        setTimeout(() => {

            addCartButton.innerHTML = "🛒 Ajouter au panier";

            addCartButton.style.background = "";

        }, 1800);

    });


    // ======================================
    // INITIALIZATION
    // ======================================

    displayProduct(product);

    displayDenominations();

    displayRelatedProducts();

});