import createElement from "../utils/createElements.js";

const cartItems = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  thumbnail:
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  title: "herman herman herman herman herman hermans herman herman herman",
  discountedPrice: 20,
  quantity: 2,
  totalPrice: 200,
}));

// ========================= shopping cart =========================>
// > render cart items
// > increase and decrease quantity cart item

const main = document.getElementById("main");

const containerShoppingCart = createElement("div");
containerShoppingCart.setClass("container-shopping-cart");

main.appendChild(containerShoppingCart.element);

function renderCartItems(items) {
  containerShoppingCart.innerHTML = "";
  items.forEach((item) => {
    const shoppingList = createElement("div");
    shoppingList.setClass("shopping-list");

    // ==================== cart life side ====================>
    // > container shopping cart left side
    // > thunbnail cart item
    const shoppingCartLeft = createElement("div");
    shoppingCartLeft.setClass("shopping-cart-left");

    const thumbnailCart = createElement("img");
    thumbnailCart.setAttribute("src", item.thumbnail);
    thumbnailCart.setAttribute("width", 100);
    thumbnailCart.setAttribute("height", 100);
    thumbnailCart.setAttribute("alt", "product image");
    thumbnailCart.setClass("shopping-list-img");

    shoppingCartLeft.element.appendChild(thumbnailCart.element);
    shoppingList.element.appendChild(shoppingCartLeft.element);
    // ==================== cart life side ====================>

    // ==================== cart right side ====================>
    // > container shopping cart right side
    // > title cart item
    // > discounted price cart item
    // > quantity cart item
    // > total price cart item
    // > button increase and decrease quantity cart item
    const shoppingCartRight = createElement("div");
    shoppingCartRight.setClass("shopping-cart-right");

    const titleCart = createElement("h3");
    titleCart.setClass("shopping-list-title");
    titleCart.setInnerText(item.title);

    const discountedPriceCart = createElement("span");
    discountedPriceCart.setClass("shopping-list-discounted-price");
    discountedPriceCart.setInnerText(`Price : $${item.discountedPrice}`);

    // ==================== container increase and decrease quantity cart item ====================>
    const containerQuantity = createElement("div");
    containerQuantity.setClass("container-quantity");
    containerQuantity.setInnerText("Quantity: ");

    // > button decrease quantity cart item
    const buttonDecrease = createElement("button");
    buttonDecrease.setClass("button-decrease");
    const iconDecrease = createElement("i");
    iconDecrease.setClass("fa-solid");
    iconDecrease.setClass("fa-minus");
    // > button decrease quantity cart item

    buttonDecrease.element.appendChild(iconDecrease.element);
    const quantityCart = createElement("span");
    quantityCart.setClass("shopping-list-quantity");
    quantityCart.setInnerText(`${item.quantity}`);

    // > button increase quantity cart item
    const buttonIncrease = createElement("button");
    buttonIncrease.setClass("button-increase");
    const iconIncrease = createElement("i");
    iconIncrease.setClass("fa-solid");
    iconIncrease.setClass("fa-plus");

    buttonIncrease.element.appendChild(iconIncrease.element);
    // > button increase quantity cart item

    containerQuantity.element.appendChild(buttonDecrease.element);
    containerQuantity.element.appendChild(quantityCart.element);
    containerQuantity.element.appendChild(buttonIncrease.element);
    // ==================== container increase and decrease quantity cart item ====================>

    const totalPriceCart = createElement("span");
    totalPriceCart.setClass("shopping-list-total-price");
    totalPriceCart.setInnerText(`Total Price: $${item.totalPrice}`);

    shoppingCartRight.element.appendChild(titleCart.element);
    shoppingCartRight.element.appendChild(discountedPriceCart.element);
    shoppingCartRight.element.appendChild(containerQuantity.element);
    shoppingCartRight.element.appendChild(totalPriceCart.element);

    shoppingList.element.appendChild(shoppingCartRight.element);
    // ==================== cart right side ====================>

    containerShoppingCart.element.appendChild(shoppingList.element);
  });
}

renderCartItems(cartItems);

// ========================= summary order =========================>
// > container summary order
// > Total Payment
// > Checkout button
const summaryOrder = createElement("div");
summaryOrder.setClass("summary-order");
summaryOrder.setInnerText("Summary Order");

const totalPayment = createElement("p");
totalPayment.setClass("total-payment");
totalPayment.setInnerText("Total Payment(2): $200");

// > checkout button
const checkoutButton = createElement("button");
checkoutButton.setClass("checkout-button");
checkoutButton.setInnerText("Checkout");
// > checkout button

// > clear all cart button
const clearAllCartButton = createElement("button");
clearAllCartButton.setClass("clear-all-cart-button");
clearAllCartButton.setInnerText("Clear All Cart");
// > clear all cart button

summaryOrder.element.appendChild(totalPayment.element);
summaryOrder.element.appendChild(checkoutButton.element);
summaryOrder.element.appendChild(clearAllCartButton.element);

containerShoppingCart.element.appendChild(summaryOrder.element);
// ========================= summary order =========================>

export { containerShoppingCart, renderCartItems };
