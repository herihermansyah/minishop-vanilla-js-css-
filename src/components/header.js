import { containerShoppingCart } from "./shoppingCart.js";
import { logo } from "./ui/logo.js";
import { containerBadge } from "./ui/userAction.js";
// ======================== header ========================
// select tag header by id
// create visible header while scrolling

// select id header =========================>
const header = document.getElementById("header");
// select id header =========================>

// logic visible header =========================>
let currentScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  console.log(scrollY);

  if (scrollY > 50 && scrollY > currentScroll) {
    header.classList.add("visible");
    containerShoppingCart.setClass("visible-cart");
  } else {
    header.classList.remove("visible");
    containerShoppingCart.removeClass("visible-cart");
  }

  currentScroll = scrollY;
});
// logic visible header =========================>

header.appendChild(logo.element);
header.appendChild(containerBadge.element);
