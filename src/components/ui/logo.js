import createElement from "../../utils/createElements.js";
// ======================== logo ========================
// split logo text use tag span

// container logo =========================>
const logo = createElement("div");
logo.setClass("container-logo");
// container logo =========================>

// logo text =========================>
const logoText = createElement("h1");
logoText.setClass("logo-text");
// logo text =========================>

// logo text mini =========================>
const spanOne = createElement("span");
spanOne.setInnerText("Mini");
spanOne.setClass("logo-mini");
// logo text mini =========================>

// logo text shop =========================>
const spanTwo = createElement("span");
spanTwo.setInnerText("Shop");
spanTwo.setClass("logo-shop");
// logo text shop =========================>

// pairing the entire logo inside logo element =========================>
logoText.element.appendChild(spanOne.element);
logoText.element.appendChild(spanTwo.element);
logo.element.appendChild(logoText.element);
// pairing the entire logo inside logo element =========================>

export { logo };
