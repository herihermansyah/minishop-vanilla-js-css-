import createElement from "../../utils/createElements.js";
// ======================== user action ========================
// container shopping cart
// icon and counter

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
countBadge.setInnerText("99+");
// count badge =========================>

// pairing the entire badge inside containerBadge =========================>
containerBadge.element.appendChild(iconCart.element);
containerBadge.element.appendChild(countBadge.element);
// pairing the entire badge inside containerBadge =========================>

export { containerBadge };
