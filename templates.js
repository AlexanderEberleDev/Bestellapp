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
    const INDEX = item.dishIndex;
    const QUANTITY = item.quantity;
    const BUTTONS = getBasketSideButtons(INDEX, QUANTITY);

    return `<div class="basketItemDetails">
        ${BUTTONS.left}
        <span>${QUANTITY}x</span>
        ${getBasketButtonTemplate("plus", INDEX, "+", "Menge erhöhen")}
        <strong>${formatPrice(price * QUANTITY)}</strong>
        ${BUTTONS.right}
    </div>`;
}

function getBasketSideButtons(dishIndex, quantity) {
    const TRASH = getTrashButtonTemplate(dishIndex);

    if (quantity === 1) {
        return {left: TRASH, right: ""};
    }

    return {left: getMinusButtonTemplate(dishIndex), right: TRASH};
}

function getTrashButtonTemplate(dishIndex) {
    const ICON = '<img src="assets/icons/trashbin-active.png" alt="" />';
    const LABEL = "Gericht entfernen";
    return getBasketButtonTemplate("remove", dishIndex, ICON, LABEL);
}

function getMinusButtonTemplate(dishIndex) {
    return getBasketButtonTemplate("minus", dishIndex, "-", "Menge verringern");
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

function getEmptyBasketTemplate() {
    return "<p>Dein Warenkorb ist leer.</p>";
}
