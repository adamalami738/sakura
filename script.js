
"use strict";

/* =========================
   SAKURA V1.0
   Adam.dev Studio
========================= */

const $ = (id) => document.getElementById(id);

let language = "es";
let category = "all";

const locales = {
    es: "es-ES",
    fr: "fr-FR",
    en: "en-IE"
};

/* TRANSLATIONS */

const translations = {

    es: {
        navHome: "Inicio",
        navStory: "Historia",
        navMenu: "Carta",
        navGallery: "Galería",
        navReservation: "Reservas",
        navContact: "Contacto",

        heroLabel: "AUTÉNTICA COCINA JAPONESA",
        heroDesc: "Un viaje a través de los verdaderos sabores de Japón.",
        exploreMenu: "Descubrir la carta",
        ourStory: "Nuestra historia",
        heroDetail: "Tradición · Arte · Sabor",

        storyLabel: "NUESTRA ESENCIA",
        storyTitle: "Más que un restaurante.",
        storyP1: "Sakura es un homenaje a la gastronomía japonesa, donde la tradición, la técnica y los ingredientes frescos se unen para crear una experiencia única.",
        storyP2: "Cada plato cuenta una historia. Cada detalle refleja la belleza de la cultura japonesa y el respeto por sus tradiciones.",

        value1: "Tradición",
        value1Desc: "Siglos de arte culinario.",
        value2: "Calidad",
        value2Desc: "Ingredientes seleccionados.",
        value3: "Armonía",
        value3Desc: "Equilibrio en cada detalle.",

        menuLabel: "NUESTRA CARTA",
        menuTitle: "Platos de autor",
        menuDesc: "Una selección de los mejores sabores de Japón.",
        all: "Todos",
        sushi: "Sushi",
        ramen: "Ramen",
        hot: "Platos calientes",
        desserts: "Postres",
        specialty: "Especialidad",
        menuNote: "Consulta con nuestro equipo sobre alérgenos e intolerancias.",

        quote: "Cada encuentro es irrepetible.",
        quoteDesc: "La filosofía japonesa de apreciar cada momento.",

        galleryLabel: "GALERÍA",
        galleryTitle: "Momentos Sakura",
        galleryDesc: "Un universo de sabores, cultura y belleza.",
        gallery1: "Nuestro espacio",
        gallery2: "La belleza de Japón",
        gallery3: "El ritual del té",
        gallery4: "Tradición japonesa",

        reservationLabel: "RESERVAS",
        reservationTitle: "Reserva tu mesa.",
        reservationDesc: "Disfruta de una experiencia gastronómica japonesa inolvidable.",
        hours: "Horario",
        days: "Martes — Domingo",
        monday: "Lunes",
        closed: "Cerrado",

        name: "Nombre completo",
        email: "Correo electrónico",
        date: "Fecha",
        time: "Hora",
        guests: "Número de personas",
        request: "Peticiones especiales",
        submit: "Reservar ahora",
        selectTime: "Selecciona una hora",

        demoNote: "Formulario de demostración. No realiza reservas reales.",
        success: "¡Gracias! Tu solicitud de demostración es válida. No se ha realizado ninguna reserva real.",
        invalidDate: "Selecciona una fecha válida que no haya pasado.",
        invalidTime: "Selecciona una hora disponible.",
        mondayClosed: "Estamos cerrados los lunes. Selecciona otro día.",
        missingFields: "Completa correctamente todos los campos obligatorios.",

        contactLabel: "CONTACTO",
        contactTitle: "Descubre Sakura",
        location: "Ubicación",
        demoLocation: "Ubicación ilustrativa",
        demoProject: "Proyecto de demostración",

        footerText: "El arte de la gastronomía japonesa.",
        designedBy: "Diseñado por",

        close: "Cerrar",
        previous: "Anterior",
        next: "Siguiente",
        backToTop: "Volver arriba",
        scrollDown: "Desplazar hacia abajo",
        storyAlt: "Restaurante japonés tradicional entre cerezos",
        imageUnavailable: "Imagen no disponible"
    },

    fr: {
        navHome: "Accueil",
        navStory: "Histoire",
        navMenu: "Carte",
        navGallery: "Galerie",
        navReservation: "Réservations",
        navContact: "Contact",

        heroLabel: "CUISINE JAPONAISE AUTHENTIQUE",
        heroDesc: "Un voyage à travers les véritables saveurs du Japon.",
        exploreMenu: "Découvrir la carte",
        ourStory: "Notre histoire",
        heroDetail: "Tradition · Art · Saveur",

        storyLabel: "NOTRE ESSENCE",
        storyTitle: "Plus qu'un restaurant.",
        storyP1: "Sakura rend hommage à la gastronomie japonaise, où la tradition, la technique et les ingrédients frais s'unissent pour créer une expérience unique.",
        storyP2: "Chaque plat raconte une histoire. Chaque détail reflète la beauté de la culture japonaise et le respect de ses traditions.",

        value1: "Tradition",
        value1Desc: "Des siècles d'art culinaire.",
        value2: "Qualité",
        value2Desc: "Des ingrédients sélectionnés.",
        value3: "Harmonie",
        value3Desc: "L'équilibre dans chaque détail.",

        menuLabel: "NOTRE CARTE",
        menuTitle: "Plats signature",
        menuDesc: "Une sélection des meilleures saveurs du Japon.",
        all: "Tous",
        sushi: "Sushi",
        ramen: "Ramen",
        hot: "Plats chauds",
        desserts: "Desserts",
        specialty: "Spécialité",
        menuNote: "Consultez notre équipe concernant les allergènes et les intolérances.",

        quote: "Chaque rencontre est unique.",
        quoteDesc: "La philosophie japonaise qui invite à apprécier chaque instant.",

        galleryLabel: "GALERIE",
        galleryTitle: "Moments Sakura",
        galleryDesc: "Un univers de saveurs, de culture et de beauté.",
        gallery1: "Notre espace",
        gallery2: "La beauté du Japon",
        gallery3: "Le rituel du thé",
        gallery4: "Tradition japonaise",

        reservationLabel: "RÉSERVATIONS",
        reservationTitle: "Réservez votre table.",
        reservationDesc: "Profitez d'une expérience gastronomique japonaise inoubliable.",
        hours: "Horaires",
        days: "Mardi — Dimanche",
        monday: "Lundi",
        closed: "Fermé",

        name: "Nom complet",
        email: "Adresse e-mail",
        date: "Date",
        time: "Heure",
        guests: "Nombre de personnes",
        request: "Demandes particulières",
        submit: "Réserver maintenant",
        selectTime: "Choisir une heure",

        demoNote: "Formulaire de démonstration. Aucune réservation réelle.",
        success: "Merci ! Votre demande de démonstration est valide. Aucune réservation réelle n'a été effectuée.",
        invalidDate: "Choisissez une date valide qui n'est pas passée.",
        invalidTime: "Choisissez une heure disponible.",
        mondayClosed: "Nous sommes fermés le lundi. Choisissez un autre jour.",
        missingFields: "Remplissez correctement tous les champs obligatoires.",

        contactLabel: "CONTACT",
        contactTitle: "Découvrez Sakura",
        location: "Localisation",
        demoLocation: "Localisation illustrative",
        demoProject: "Projet de démonstration",

        footerText: "L'art de la gastronomie japonaise.",
        designedBy: "Conçu par",

        close: "Fermer",
        previous: "Précédent",
        next: "Suivant",
        backToTop: "Retour en haut",
        scrollDown: "Défiler vers le bas",
        storyAlt: "Restaurant japonais traditionnel entouré de cerisiers",
        imageUnavailable: "Image indisponible"
    },

    en: {
        navHome: "Home",
        navStory: "Our Story",
        navMenu: "Menu",
        navGallery: "Gallery",
        navReservation: "Reservations",
        navContact: "Contact",

        heroLabel: "AUTHENTIC JAPANESE CUISINE",
        heroDesc: "A journey through the true flavors of Japan.",
        exploreMenu: "Explore the menu",
        ourStory: "Our story",
        heroDetail: "Tradition · Art · Flavor",

        storyLabel: "OUR ESSENCE",
        storyTitle: "More than a restaurant.",
        storyP1: "Sakura is a tribute to Japanese gastronomy, where tradition, technique and fresh ingredients come together to create a unique experience.",
        storyP2: "Every dish tells a story. Every detail reflects the beauty of Japanese culture and respect for its traditions.",

        value1: "Tradition",
        value1Desc: "Centuries of culinary art.",
        value2: "Quality",
        value2Desc: "Carefully selected ingredients.",
        value3: "Harmony",
        value3Desc: "Balance in every detail.",

        menuLabel: "OUR MENU",
        menuTitle: "Signature dishes",
        menuDesc: "A selection of the finest flavors of Japan.",
        all: "All",
        sushi: "Sushi",
        ramen: "Ramen",
        hot: "Hot dishes",
        desserts: "Desserts",
        specialty: "Signature",
        menuNote: "Please ask our team about allergens and food intolerances.",

        quote: "Every encounter is unique.",
        quoteDesc: "The Japanese philosophy of appreciating every moment.",

        galleryLabel: "GALLERY",
        galleryTitle: "Moments at Sakura",
        galleryDesc: "A world of flavors, culture and beauty.",
        gallery1: "Our space",
        gallery2: "The beauty of Japan",
        gallery3: "The tea ritual",
        gallery4: "Japanese tradition",

        reservationLabel: "RESERVATIONS",
        reservationTitle: "Book your table.",
        reservationDesc: "Enjoy an unforgettable Japanese dining experience.",
        hours: "Opening hours",
        days: "Tuesday — Sunday",
        monday: "Monday",
        closed: "Closed",

        name: "Full name",
        email: "Email address",
        date: "Date",
        time: "Time",
        guests: "Number of guests",
        request: "Special requests",
        submit: "Reserve now",
        selectTime: "Select a time",

        demoNote: "Demonstration form. No real reservations are made.",
        success: "Thank you! Your demo request is valid. No real reservation has been made.",
        invalidDate: "Please select a valid date that is not in the past.",
        invalidTime: "Please select an available time.",
        mondayClosed: "We are closed on Mondays. Please choose another day.",
        missingFields: "Please complete all required fields correctly.",

        contactLabel: "CONTACT",
        contactTitle: "Discover Sakura",
        location: "Location",
        demoLocation: "Illustrative location",
        demoProject: "Demonstration project",

        footerText: "The art of Japanese gastronomy.",
        designedBy: "Designed by",

        close: "Close",
        previous: "Previous",
        next: "Next",
        backToTop: "Back to top",
        scrollDown: "Scroll down",
        storyAlt: "Traditional Japanese restaurant surrounded by cherry blossoms",
        imageUnavailable: "Image unavailable"
    }

};

function t(key) {
    return translations[language][key]
        ?? translations.es[key]
        ?? key;
}

/* LOCAL STORAGE */

try {
    const savedLanguage = localStorage.getItem("sakura-language");

    if (savedLanguage && Object.hasOwn(translations, savedLanguage)) {
        language = savedLanguage;
    }
} catch (error) {
    console.warn("Local storage unavailable.");
}

/* MENU PRODUCTS */

const products = [

    {
        id: 1,
        category: "sushi",
        price: 1890,
        image: "images/sushi-mix.webp",
        special: true,

        name: {
            es: "Sushi Mix",
            fr: "Sushi Mix",
            en: "Sushi Mix"
        },

        desc: {
            es: "Selección de nigiris de salmón, atún y pescado blanco.",
            fr: "Sélection de nigiris au saumon, thon et poisson blanc.",
            en: "A selection of salmon, tuna and white fish nigiri."
        }
    },

    {
        id: 2,
        category: "sushi",
        price: 1690,
        image: "images/sushi-roll.webp",
        special: true,

        name: {
            es: "Sakura Roll",
            fr: "Sakura Roll",
            en: "Sakura Roll"
        },

        desc: {
            es: "Roll de salmón, aguacate, pepino y huevas de pescado.",
            fr: "Roll au saumon, avocat, concombre et œufs de poisson.",
            en: "Salmon roll with avocado, cucumber and fish roe."
        }
    },

    {
        id: 3,
        category: "ramen",
        price: 1590,
        image: "images/ramen.webp",
        special: true,

        name: {
            es: "Ramen Tonkotsu",
            fr: "Ramen Tonkotsu",
            en: "Tonkotsu Ramen"
        },

        desc: {
            es: "Caldo tradicional de cerdo, fideos, huevo y cebollino.",
            fr: "Bouillon traditionnel de porc, nouilles, œuf et ciboule.",
            en: "Traditional pork broth, noodles, egg and spring onion."
        }
    },

    {
        id: 4,
        category: "hot",
        price: 1490,
        image: "images/tempura.webp",

        name: {
            es: "Tempura Ebi",
            fr: "Tempura Ebi",
            en: "Ebi Tempura"
        },

        desc: {
            es: "Langostinos crujientes en una ligera masa japonesa.",
            fr: "Crevettes croustillantes dans une pâte japonaise légère.",
            en: "Crispy prawns in a light Japanese batter."
        }
    },

    {
        id: 5,
        category: "hot",
        price: 990,
        image: "images/gyoza.webp",

        name: {
            es: "Gyoza",
            fr: "Gyoza",
            en: "Gyoza"
        },

        desc: {
            es: "Empanadillas japonesas rellenas de pollo y verduras.",
            fr: "Raviolis japonais farcis au poulet et aux légumes.",
            en: "Japanese dumplings filled with chicken and vegetables."
        }
    },

    {
        id: 6,
        category: "hot",
        price: 1290,
        image: "images/yakitori.webp",

        name: {
            es: "Yakitori",
            fr: "Yakitori",
            en: "Yakitori"
        },

        desc: {
            es: "Brochetas de pollo a la parrilla con salsa japonesa.",
            fr: "Brochettes de poulet grillées à la sauce japonaise.",
            en: "Grilled chicken skewers with Japanese sauce."
        }
    },

    {
        id: 7,
        category: "desserts",
        price: 690,
        image: "images/mochi.webp",

        name: {
            es: "Mochi japonés",
            fr: "Mochi japonais",
            en: "Japanese Mochi"
        },

        desc: {
            es: "Dulces tradicionales de arroz con relleno de judía roja.",
            fr: "Gâteaux de riz traditionnels à la pâte de haricots rouges.",
            en: "Traditional rice cakes with sweet red bean filling."
        }
    },

    {
        id: 8,
        category: "desserts",
        price: 790,
        image: "images/matcha.webp",

        name: {
            es: "Tarta de Matcha",
            fr: "Gâteau au Matcha",
            en: "Matcha Cake"
        },

        desc: {
            es: "Bizcocho de té verde matcha con crema y frutos rojos.",
            fr: "Gâteau au thé vert matcha, crème et fruits rouges.",
            en: "Matcha green tea cake with cream and berries."
        }
    }

];

/* IMAGE FALLBACK */

function imageFallback() {

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
            width="800" height="500" viewBox="0 0 800 500">

            <rect width="800" height="500" fill="#171413"/>

            <rect x="20" y="20" width="760" height="460"
                fill="none" stroke="#c5a059" stroke-width="1"/>

            <text x="400" y="220"
                font-family="serif"
                font-size="80"
                text-anchor="middle"
                fill="#bc002d">桜</text>

            <text x="400" y="300"
                font-family="serif"
                font-size="45"
                letter-spacing="8"
                text-anchor="middle"
                fill="#f5efe6">SAKURA</text>

            <text x="400" y="350"
                font-family="sans-serif"
                font-size="18"
                text-anchor="middle"
                fill="#c5a059">${t("imageUnavailable")}</text>

        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8,"
        + encodeURIComponent(svg);
}

function setupImage(img) {

    if (!img || !img.getAttribute("src")) return;

    img.onerror = function () {

        console.warn("Image not found:", img.getAttribute("src"));

        img.onerror = null;
        img.dataset.failed = "true";
        img.src = imageFallback();

    };

    if (img.complete && img.naturalWidth === 0) {
        img.onerror();
    }

}

/* CURRENCY */

function money(price) {

    return new Intl.NumberFormat(locales[language], {
        style: "currency",
        currency: "EUR"
    }).format(price / 100);

}

/* MENU RENDERING */

function renderMenu() {

    const grid = $("menu-grid");

    const filteredProducts = category === "all"
        ? products
        : products.filter((product) => product.category === category);

    grid.replaceChildren();

    filteredProducts.forEach((product, index) => {

        const card = document.createElement("article");
        card.className = "menu-card";
        card.style.animationDelay = `${index * 45}ms`;

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "menu-image";

        const img = document.createElement("img");

        img.src = product.image;
        img.alt = product.name[language];
        img.loading = "lazy";
        img.decoding = "async";

        imageWrapper.appendChild(img);
        setupImage(img);

        if (product.special) {

            const tag = document.createElement("span");
            tag.className = "food-tag";
            tag.textContent = t("specialty");

            imageWrapper.appendChild(tag);

        }

        const info = document.createElement("div");
        info.className = "menu-info";

        const titleWrapper = document.createElement("div");
        titleWrapper.className = "menu-title";

        const title = document.createElement("h3");
        title.textContent = product.name[language];

        const price = document.createElement("strong");
        price.textContent = money(product.price);

        const description = document.createElement("p");
        description.textContent = product.desc[language];

        titleWrapper.append(title, price);
        info.append(titleWrapper, description);
        card.append(imageWrapper, info);

        grid.appendChild(card);

    });

    document.querySelectorAll(".filter-btn").forEach((button) => {

        const active = button.dataset.category === category;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

    });

}

/* MENU FILTERS */

$("menu-filters").addEventListener("click", (event) => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    category = button.dataset.category;

    renderMenu();

});

/* MOBILE NAVIGATION */

const menuToggle = $("menu-toggle");
const navLinks = $("nav-links");

function setMobileMenu(open) {

    menuToggle.classList.toggle("active", open);
    navLinks.classList.toggle("active", open);

    menuToggle.setAttribute("aria-expanded", String(open));

}

menuToggle.addEventListener("click", () => {

    setMobileMenu(!navLinks.classList.contains("active"));

});

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        setMobileMenu(false);

    });

});

document.addEventListener("click", (event) => {

    if (!event.target.closest(".navbar")) {
        setMobileMenu(false);
    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 1000) {
        setMobileMenu(false);
    }

});

/* GALLERY */

const galleryPhotos = [

    {
        image: "images/gallery1.webp",
        key: "gallery1"
    },

    {
        image: "images/gallery2.webp",
        key: "gallery2"
    },

    {
        image: "images/gallery3.webp",
        key: "gallery3"
    },

    {
        image: "images/gallery4.webp",
        key: "gallery4"
    }

];

const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const lightbox = $("lightbox");
const lightboxImage = $("lightbox-image");

let currentImage = 0;
let previousFocus = null;

function updateGallery() {

    galleryItems.forEach((item, index) => {

        const photo = galleryPhotos[index];
        const img = item.querySelector("img");

        img.alt = t(photo.key);

        item.setAttribute("aria-label", t(photo.key));

        setupImage(img);

    });

    const storyImage = document.querySelector(".story-image img");

    storyImage.alt = t("storyAlt");

    setupImage(storyImage);

}

function showImage(index) {

    currentImage = (
        index + galleryPhotos.length
    ) % galleryPhotos.length;

    const photo = galleryPhotos[currentImage];

    lightboxImage.onerror = null;
    delete lightboxImage.dataset.failed;

    lightboxImage.src = photo.image;
    lightboxImage.alt = t(photo.key);

    setupImage(lightboxImage);

    $("lightbox-caption").textContent = t(photo.key);

    $("lightbox-counter").textContent =
        `${currentImage + 1} / ${galleryPhotos.length}`;

}

function openLightbox(index) {

    previousFocus = document.activeElement;

    showImage(index);

    if (!lightbox.open) {
        lightbox.showModal();
    }

    document.body.classList.add("modal-open");

    $("lightbox-close").focus();

}

function closeLightbox() {

    if (lightbox.open) {
        lightbox.close();
    }

}

lightbox.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

    if (previousFocus) {
        previousFocus.focus();
    }

});

galleryItems.forEach((item) => {

    item.addEventListener("click", () => {

        openLightbox(Number(item.dataset.index));

    });

});

$("lightbox-close").addEventListener("click", closeLightbox);

$("lightbox-prev").addEventListener("click", () => {

    showImage(currentImage - 1);

});

$("lightbox-next").addEventListener("click", () => {

    showImage(currentImage + 1);

});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

document.addEventListener("keydown", (event) => {

    if (lightbox.open) {

        if (event.key === "ArrowRight") {

            event.preventDefault();
            showImage(currentImage + 1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            showImage(currentImage - 1);

        }

    } else if (event.key === "Escape") {

        setMobileMenu(false);

    }

});

/* RESERVATION DATE AND TIME */

const dateInput = $("date");
const timeInput = $("time");
const reservationForm = $("reservation-form");

function getMadridDateTime() {

    const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Madrid",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    });

    const parts = {};

    formatter.formatToParts(new Date()).forEach((part) => {

        if (part.type !== "literal") {
            parts[part.type] = part.value;
        }

    });

    return {
        date: `${parts.year}-${parts.month}-${parts.day}`,
        time: `${parts.hour}:${parts.minute}`
    };

}

function isMonday(date) {

    if (!date) return false;

    const day = new Date(`${date}T12:00:00Z`).getUTCDay();

    return day === 1;

}

/* 13:00 — 22:00
   Last booking one hour before closing */

const timeSlots = [];

for (let minutes = 13 * 60; minutes <= 22 * 60; minutes += 30) {

    const hours = String(
        Math.floor(minutes / 60)
    ).padStart(2, "0");

    const mins = String(
        minutes % 60
    ).padStart(2, "0");

    timeSlots.push(`${hours}:${mins}`);

}

function updateTimeSlots() {

    const now = getMadridDateTime();
    const previousValue = timeInput.value;
    const selectedDate = dateInput.value;

    dateInput.min = now.date;

    timeInput.replaceChildren();

    const placeholder = document.createElement("option");

    placeholder.value = "";
    placeholder.textContent = t("selectTime");
    placeholder.disabled = true;
    placeholder.selected = true;

    timeInput.appendChild(placeholder);

    const validDate = Boolean(
        selectedDate
        && selectedDate >= now.date
        && !isMonday(selectedDate)
    );

    timeInput.disabled = !validDate;

    timeSlots.forEach((slot) => {

        const option = document.createElement("option");

        option.value = slot;
        option.textContent = slot;

        option.disabled =
            !validDate
            || (
                selectedDate === now.date
                && slot <= now.time
            );

        timeInput.appendChild(option);

    });

    const validPrevious = Array.from(timeInput.options).some(
        (option) => option.value === previousValue && !option.disabled
    );

    if (validPrevious) {
        timeInput.value = previousValue;
    }

}

function displayMessage(key, type) {

    const message = $("form-message");

    message.textContent = t(key);
    message.className = `form-message ${type}`;

}

function clearMessage() {

    const message = $("form-message");

    message.textContent = "";
    message.className = "form-message";

}

dateInput.addEventListener("change", () => {

    clearMessage();

    const now = getMadridDateTime();

    if (dateInput.value && dateInput.value < now.date) {

        dateInput.value = "";
        displayMessage("invalidDate", "error");

    } else if (isMonday(dateInput.value)) {

        dateInput.value = "";
        displayMessage("mondayClosed", "error");

    }

    updateTimeSlots();

});

reservationForm.addEventListener("input", (event) => {

    if (event.target !== dateInput) {
        clearMessage();
    }

});

/* DEMO RESERVATION */

reservationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    clearMessage();

    const name = $("name").value.trim();
    const email = $("email").value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const guests = Number($("guests").value);

    const now = getMadridDateTime();

    if (
        !name
        || !email
        || !$("email").validity.valid
        || !date
        || !time
        || !Number.isInteger(guests)
        || guests < 1
        || guests > 8
    ) {

        displayMessage("missingFields", "error");
        return;

    }

    if (date < now.date) {

        displayMessage("invalidDate", "error");
        updateTimeSlots();
        return;

    }

    if (isMonday(date)) {

        displayMessage("mondayClosed", "error");
        updateTimeSlots();
        return;

    }

    if (
        !timeSlots.includes(time)
        || (
            date === now.date
            && time <= now.time
        )
    ) {

        displayMessage("invalidTime", "error");
        updateTimeSlots();
        return;

    }

    // Demo only: no data is sent to any server.

    reservationForm.reset();

    updateTimeSlots();

    displayMessage("success", "success");

});

/* LANGUAGE SWITCHER */

function applyLanguage(newLanguage) {

    if (!Object.hasOwn(translations, newLanguage)) return;

    language = newLanguage;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {

        element.textContent = t(element.dataset.i18n);

    });

    document.querySelectorAll(".lang-btn").forEach((button) => {

        const active = button.dataset.lang === language;

        button.classList.toggle("active", active);

        button.setAttribute("aria-pressed", String(active));

    });

    menuToggle.setAttribute("aria-label", t("navMenu"));

    $("lightbox-close").setAttribute("aria-label", t("close"));

    $("lightbox-prev").setAttribute("aria-label", t("previous"));

    $("lightbox-next").setAttribute("aria-label", t("next"));

    lightbox.setAttribute("aria-label", t("navGallery"));

    $("back-to-top").setAttribute("aria-label", t("backToTop"));

    document.querySelector(".scroll-down").setAttribute(
        "aria-label",
        t("scrollDown")
    );

    try {

        localStorage.setItem("sakura-language", language);

    } catch (error) {

        console.warn("Language preference could not be saved.");

    }

    renderMenu();
    updateGallery();
    updateTimeSlots();
    clearMessage();

    if (lightbox.open) {
        showImage(currentImage);
    }

}

document.querySelectorAll(".lang-btn").forEach((button) => {

    button.addEventListener("click", () => {

        applyLanguage(button.dataset.lang);

    });

});

/* SCROLL ANIMATIONS */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion.matches) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach((element) => {

        observer.observe(element);

    });

    document.body.classList.add("animations-enabled");

}

/* HEADER AND ACTIVE NAVIGATION */

const header = $("header");
const backToTop = $("back-to-top");

const sections = Array.from(
    document.querySelectorAll("main section[id]")
);

const navigationLinks = Array.from(
    navLinks.querySelectorAll("a")
);

function updateScroll() {

    header.classList.toggle("scrolled", window.scrollY > 40);

    backToTop.classList.toggle("visible", window.scrollY > 500);

    let activeSection = "home";

    const offset = header.offsetHeight + 80;

    sections.forEach((section) => {

        if (section.getBoundingClientRect().top <= offset) {

            activeSection = section.id;

        }

    });

    if (
        window.scrollY > 0
        && window.innerHeight + window.scrollY
        >= document.documentElement.scrollHeight - 5
    ) {

        activeSection = "contact";

    }

    navigationLinks.forEach((link) => {

        const active = link.getAttribute("href") === `#${activeSection}`;

        link.classList.toggle("active", active);

        if (active) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

let scrollScheduled = false;

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        scrollScheduled = true;

        requestAnimationFrame(() => {

            updateScroll();
            scrollScheduled = false;

        });

    }

}, {
    passive: true
});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "auto" : "smooth"
    });

});

/* INITIALIZATION */

$("year").textContent = new Date().getFullYear();

applyLanguage(language);

updateScroll();

console.log("SAKURA V1.0 — Adam.dev Studio");
