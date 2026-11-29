function getDishTemplate(dish, dishIndex) {
    const PRICE = formatPrice(dish.price);

    return `
        <article class="dishCard">
            <h3>${dish.name}</h3>
            <p>${dish.description}</p>
            <strong class="dishPrice">${PRICE}</strong>
            <button
                type="button"
                class="addButton"
                data-index="${dishIndex}"
                aria-label="${dish.name} zum Warenkorb hinzufügen"
            >+</button>
        </article>
    `;
}

function getCategoryTemplate(category, dishesHtml) {
    return `
        <section class="menuCategory" id="${category.id}">
            <h2>
                <img src="assets/icons/${category.icon}" alt="" /> ${category.name}
            </h2>
            <img class="categoryImage" src="assets/img/${category.image}" alt="" />
            ${dishesHtml}
        </section>
    `;
}

function getBasketItemTemplate(item) {
    const DISH = DISHES[item.dishIndex];

    return `<article class="basketItem">
        <h3>${DISH.name}</h3>
        ${getBasketItemDetailsTemplate(item, DISH.price)}
    </article>`;
}

function getBasketItemDetailsTemplate(item, price) {
    const ICON = '<img src="assets/icons/trashbin-active.png" alt="" />';
    const TRASH_BUTTON = getBasketButtonTemplate(
        "remove",
        item.dishIndex,
        ICON,
        "Gericht entfernen",
    );
    const MINUS_BUTTON = getBasketButtonTemplate(
        "minus",
        item.dishIndex,
        "-",
        "Menge verringern",
    );

    return `<div class="basketItemDetails">
        ${item.quantity === 1 ? TRASH_BUTTON : MINUS_BUTTON}
        <span>${item.quantity}x</span>
        ${getBasketButtonTemplate("plus", item.dishIndex, "+", "Menge erhöhen")}
        <strong>${formatPrice(price * item.quantity)}</strong>
        ${item.quantity > 1 ? TRASH_BUTTON : ""}
    </div>`;
}

function getBasketButtonTemplate(action, dishIndex, content, label) {
    return `<button type="button" class="basketButton" data-action="${action}"
        data-index="${dishIndex}" aria-label="${label} - ${DISHES[dishIndex].name}">
        ${content}
    </button>`;
}

function formatPrice(price) {
    const PRICE_WITH_DOT = price.toFixed(2);
    return PRICE_WITH_DOT.replace(".", ",") + " €";
}

function getBasketTotalsTemplate(subtotal, deliveryFee) {
    const TOTAL = subtotal + deliveryFee;

    return `<section class="basketTotals" aria-label="Preisübersicht">
                <p><span>Zwischensumme</span><span class="basketAmount">${formatPrice(subtotal)}</span></p>
                <p><span>Lieferkosten</span><span class="basketAmount">${formatPrice(deliveryFee)}</span></p>
                <p class="basketTotal"><span>Gesamt</span><span class="basketAmount">${formatPrice(TOTAL)}</span></p>
            </section>
            <button type="button" class="orderButton" data-action="order">
                Jetzt bestellen (${formatPrice(TOTAL)})
            </button>`;
}

function getBasketItemsTemplate(itemsHtml) {
    return `<div class="basketItems">${itemsHtml}</div>`;
}
