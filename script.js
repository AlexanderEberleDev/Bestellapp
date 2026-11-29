const MENU_LIST = document.getElementById("menuList");
const DESKTOP_BASKET = document.getElementById("desktopBasket");
const BASKET = [];
const DELIVERY_FEE = 4.99;
const ORDER_DIALOG = document.getElementById("orderDialog");

let orderTimer;

function renderMenu() {
    let menuHtml = "";

    for (const CATEGORY of CATEGORIES) {
        const DISHES_HTML = getDishesHtml(CATEGORY.id);
        menuHtml += getCategoryTemplate(CATEGORY, DISHES_HTML);
    }

    MENU_LIST.innerHTML = menuHtml;
}

function getDishesHtml(categoryId) {
    let dishesHtml = "";

    for (let dishIndex = 0; dishIndex < DISHES.length; dishIndex++) {
        const DISH = DISHES[dishIndex];

        if (DISH.category === categoryId) {
            dishesHtml += getDishTemplate(DISH, dishIndex);
        }
    }

    return dishesHtml;
}

renderMenu();
renderBasket();

MENU_LIST.addEventListener("click", handleMenuClick);
DESKTOP_BASKET.addEventListener("click", handleBasketClick);
ORDER_DIALOG.addEventListener("close", clearOrderTimer);

function handleMenuClick(event) {
    const BUTTON = event.target.closest(".addButton");
    if (!BUTTON) return;

    const DISH_INDEX = Number(BUTTON.dataset.index);
    addDish(DISH_INDEX);
    renderBasket();
}

function addDish(dishIndex) {
    for (const ITEM of BASKET) {
        if (ITEM.dishIndex === dishIndex) {
            ITEM.quantity++;
            return;
        }
    }

    BASKET.push({dishIndex: dishIndex, quantity: 1});
}

function renderBasket() {
    if (BASKET.length === 0) {
        DESKTOP_BASKET.innerHTML = getEmptyBasketTemplate();
        return;
    }

    DESKTOP_BASKET.innerHTML = getFilledBasketHtml();
}

function getFilledBasketHtml() {
    let itemsHtml = "";

    for (const ITEM of BASKET) {
        itemsHtml += getBasketItemTemplate(ITEM);
    }

    return (
        getBasketItemsTemplate(itemsHtml) +
        getBasketTotalsTemplate(getSubtotal(), DELIVERY_FEE)
    );
}

function handleBasketClick(event) {
    const BUTTON = event.target.closest("button[data-action]");
    if (!BUTTON) return;

    const ACTION = BUTTON.getAttribute("data-action");
    if (ACTION === "order") return placeOrder();

    const DISH_INDEX = Number(BUTTON.getAttribute("data-index"));
    if (ACTION === "plus") addDish(DISH_INDEX);
    if (ACTION === "minus") decreaseDish(DISH_INDEX);
    if (ACTION === "remove") removeDish(DISH_INDEX);
    renderBasket();
}

function decreaseDish(dishIndex) {
    for (const ITEM of BASKET) {
        if (ITEM.dishIndex === dishIndex && ITEM.quantity > 1) {
            ITEM.quantity--;
            return;
        }
    }
}

function removeDish(dishIndex) {
    for (let basketIndex = 0; basketIndex < BASKET.length; basketIndex++) {
        if (BASKET[basketIndex].dishIndex === dishIndex) {
            BASKET.splice(basketIndex, 1);
            return;
        }
    }
}

function getSubtotal() {
    let subtotal = 0;

    for (const ITEM of BASKET) {
        const DISH = DISHES[ITEM.dishIndex];
        subtotal += DISH.price * ITEM.quantity;
    }

    return subtotal;
}

function placeOrder() {
    BASKET.length = 0;
    renderBasket();
    ORDER_DIALOG.showModal();

    orderTimer = setTimeout(closeOrderDialog, 5000);
}

function closeOrderDialog() {
    ORDER_DIALOG.close();
}

function clearOrderTimer() {
    clearTimeout(orderTimer);
}
