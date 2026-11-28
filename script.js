const MENU_LIST = document.getElementById("menuList");
const DESKTOP_BASKET = document.getElementById("desktopBasket");
const BASKET = [];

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

MENU_LIST.addEventListener("click", handleMenuClick);
DESKTOP_BASKET.addEventListener("click", handleBasketClick);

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
    let basketHtml = "";

    for (const ITEM of BASKET) {
        basketHtml += getBasketItemTemplate(ITEM);
    }

    DESKTOP_BASKET.innerHTML = basketHtml;
}

function handleBasketClick(event) {
    const BUTTON = event.target.closest(".basketButton");
    if (!BUTTON) return;

    const DISH_INDEX = Number(BUTTON.dataset.index);
    const ACTION = BUTTON.dataset.action;

    if (ACTION === "plus") addDish(DISH_INDEX);
    if (ACTION === "minus") decreaseDish(DISH_INDEX);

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
