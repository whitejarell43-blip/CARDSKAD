// ================================================
// CARDSKAD - PRODUCT DATABASE 3.2
// EURO + USD + PRIX FIXES
// ================================================


// ================================================
// CONFIGURATION TARIFAIRE
// ================================================

const PRICE_PER_UNIT = 850;

const CARD_VALUES = [
    10,
    15,
    20,
    25,
    30,
    40,
    50,
    75,
    100
];


// ================================================
// BASE DES MARQUES
// ================================================

const brands = [

    {
        id: "playstation",
        name: "PlayStation Network",
        category: "playstation",
        emoji: "🎮",
        image: "assets/images/cards/playstation-eur.png"
    },

    {
        id: "apple",
        name: "Apple Gift Card",
        category: "apple",
        emoji: "🍎",
        image: "assets/images/cards/apple-eur.png"
    },

    {
        id: "roblox",
        name: "Roblox Gift Card",
        category: "roblox",
        emoji: "🟦",
        image: "assets/images/cards/roblox.png"
    },

    {
        id: "xbox",
        name: "Xbox Gift Card",
        category: "xbox",
        emoji: "🟢",
        image: "assets/images/cards/xbox-eur.png"
    },

    {
        id: "steam",
        name: "Steam Wallet",
        category: "steam",
        emoji: "⚙️",
        image: "assets/images/cards/steam-eur.png"
    }

];


// ================================================
// DEVISES DISPONIBLES
// ================================================

const currencies = [

    {
        code: "EUR",
        symbol: "€",
        region: "Europe"
    },

    {
        code: "USD",
        symbol: "$",
        region: "USA"
    }

];


// ================================================
// GÉNÉRATION DES PRODUITS
// PLAYSTATION, APPLE, ROBLOX, XBOX, STEAM
// ================================================

const products = [];

let productId = 1;


brands.forEach((brand) => {

    currencies.forEach((currency) => {

        CARD_VALUES.forEach((value) => {

            const price = value * PRICE_PER_UNIT;

            products.push({

                id: productId++,

                name: brand.name,

                brand: brand.id,

                category: brand.category,

                description:
                    `${brand.name} ${value}${currency.symbol} - Région ${currency.region}.`,

                value: `${value} ${currency.symbol}`,

                amount: value,

                currency: currency.code,

                currencySymbol: currency.symbol,

                region: currency.region,

                price: price,

                emoji: brand.emoji,

                image: brand.image,

                featured: [10, 20, 50].includes(value),

                available: true

            });

        });

    });

});


// ================================================
// SPOTIFY - CARTE À PRIX FIXE
// ================================================

products.push({

    id: productId++,

    name: "Spotify Premium",

    brand: "spotify",

    category: "entertainment",

    description: "Carte Spotify Premium à 4 000 FCFA.",

    value: "Carte Spotify",

    amount: null,

    currency: "XAF",

    currencySymbol: "FCFA",

    region: "Numérique",

    price: 4000,

    emoji: "🎵",

    image: "assets/images/cards/spotify.png",

    featured: true,

    available: true

});


// ================================================
// NETFLIX - CARTE À PRIX FIXE
// ================================================

products.push({

    id: productId++,

    name: "Netflix",

    brand: "netflix",

    category: "entertainment",

    description: "Carte Netflix à 6 000 FCFA.",

    value: "Carte Netflix",

    amount: null,

    currency: "XAF",

    currencySymbol: "FCFA",

    region: "Numérique",

    price: 6000,

    emoji: "🎬",

    image: "assets/images/cards/netflix.png",

    featured: true,

    available: true

});


// ================================================
// FORMATAGE DES PRIX
// ================================================

function formatPrice(price) {

    return new Intl.NumberFormat("fr-FR", {

        maximumFractionDigits: 0

    }).format(price) + " FCFA";

}


// ================================================
// RECHERCHE PAR IDENTIFIANT
// ================================================

function getProductById(id) {

    return products.find((product) => {

        return product.id === Number(id);

    });

}


// ================================================
// PRODUITS MIS EN AVANT
// ================================================

function getFeaturedProducts() {

    return products.filter((product) => {

        return product.featured && product.available;

    });

}


// ================================================
// FILTRAGE PAR CATÉGORIE
// ================================================

function getProductsByCategory(category) {

    if (!category || category === "all") {

        return products;

    }

    return products.filter((product) => {

        return product.category === category;

    });

}


// ================================================
// RECHERCHE DE PRODUITS
// ================================================

function searchProducts(query) {

    const search = String(query || "")
        .toLowerCase()
        .trim();

    if (!search) {

        return products;

    }

    return products.filter((product) => {

        return (

            product.name.toLowerCase().includes(search) ||

            product.brand.toLowerCase().includes(search) ||

            product.category.toLowerCase().includes(search) ||

            product.value.toLowerCase().includes(search) ||

            product.region.toLowerCase().includes(search) ||

            product.currency.toLowerCase().includes(search)

        );

    });

}


// ================================================
// FILTRAGE PAR DEVISE
// ================================================

function getProductsByCurrency(currency) {

    const selectedCurrency = String(currency || "")
        .toUpperCase();

    return products.filter((product) => {

        return product.currency === selectedCurrency;

    });

}


// ================================================
// FILTRAGE PAR MARQUE
// ================================================

function getProductsByBrand(brand) {

    const selectedBrand = String(brand || "")
        .toLowerCase();

    return products.filter((product) => {

        return product.brand === selectedBrand;

    });

}


// ================================================
// FILTRAGE PAR RÉGION
// ================================================

function getProductsByRegion(region) {

    const selectedRegion = String(region || "")
        .toLowerCase();

    return products.filter((product) => {

        return product.region.toLowerCase() === selectedRegion;

    });

}


// ================================================
// NOMBRE TOTAL DE PRODUITS
// ================================================

function getProductsCount() {

    return products.length;

}


// ================================================
// CALCUL DU PRIX
// ================================================

function calculateProductPrice(value) {

    const amount = Number(value);

    if (!Number.isFinite(amount) || amount <= 0) {

        return 0;

    }

    return amount * PRICE_PER_UNIT;

}


// ================================================
// FIN DE LA BASE DE DONNÉES CARDSKAD
// ================================================