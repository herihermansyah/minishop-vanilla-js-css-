// import { cartItems } from "../../store/cart-store.js";
import createElement from "../../utils/createElements.js";
import { containerShoppingCart } from "../shoppingCart.js";
// ======================== user action ========================
// > container shopping cart
// > icon and counter
// > logic to display/hide shopping cart
// > logic to close shopping cart when clicking outside

// container badge =========================>
const containerBadge = createElement("div");
containerBadge.setClass("container-badge");
// container badge =========================>

// icon cart =========================>
const iconCart = createElement("i");
iconCart.setClass("fa-solid");
iconCart.setClass("fa-cart-shopping");
// icon cart =========================>

// count badge =========================>
const countBadge = createElement("span");
countBadge.setClass("count-badge");

function updateBadgeCount(total) {
  countBadge.setInnerText(total);
}

// > get cart store on local storage
// > use reduce method to get total cart
const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
const initalTotal = savedCart.reduce((acc, item) => acc + item.quantity, 0);

updateBadgeCount(initalTotal);
// count badge =========================>

// logic to display/hide shopping cart =========================>
containerBadge.setEvent("click", () => {
  const shoppingCart = containerShoppingCart.element;
  shoppingCart.classList.toggle("toggle-cart");
});
// logic to display/hide shopping cart =========================>

// logic to close shopping cart when clicking outside =========================>
window.addEventListener("click", (event) => {
  const isClickInsideShoppingCart = containerShoppingCart.element.contains(
    event.target,
  );
  const isClickInsideBadge = containerBadge.element.contains(event.target);

  if (!isClickInsideBadge && !isClickInsideShoppingCart) {
    containerShoppingCart.element.classList.remove("toggle-cart");
  }
});
// logic to close shopping cart when clicking outside =========================>

// pairing the entire badge inside containerBadge =========================>
containerBadge.element.appendChild(iconCart.element);
containerBadge.element.appendChild(countBadge.element);
// pairing the entire badge inside containerBadge =========================>

export { containerBadge, updateBadgeCount };
