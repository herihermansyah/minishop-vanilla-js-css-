import createElement from "../utils/createElements.js";

const products = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  thumbnail:
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  title: "herman herman herman herman herman hermans herman herman herman",
  description:
    "hermansyah herman herman herman herman herman hermans herman herman herman",
  discountPercentage: 10,
  discountedPrice: 20,
  price: 99,
}));

const main = document.getElementById("main");

const productList = createElement("div");
productList.setClass("container-product-list");

products.forEach((item) => {
  // product card =========================>
  const productCard = createElement("div");
  productCard.setClass("product-card");
  // product card =========================>

  // product thumbnail =========================>
  const productThumbnail = createElement("img");
  productThumbnail.setAttribute("src", item.thumbnail);
  productThumbnail.setAttribute("width", 200);
  productThumbnail.setAttribute("height", 200);
  productThumbnail.setAttribute("alt", "product image");
  productThumbnail.setClass("product-card-img");
  // product thumbnail =========================>

  // product title =========================>
  const productTitle = createElement("h3");
  productTitle.setInnerText(item.title);
  productTitle.setClass("product-card-title");
  // product title =========================>

  // product description =========================>
  const productDescription = createElement("p");
  productDescription.setClass("product-card-description");
  productDescription.setInnerText(item.description);
  // product description =========================>

  // ==================== container calculated price ====================

  // product container price =========================>
  const containerCalculatedPrice = createElement("div");
  containerCalculatedPrice.setClass("product-card-container-calculated-price");
  // product container price =========================>

  // product discount percentage =========================>
  const productDiscountPercentage = createElement("span");
  productDiscountPercentage.setClass("product-card-discount-percentage");
  productDiscountPercentage.setInnerText(`${item.discountPercentage}% OFF`);
  // product discount percentage =========================>

  // product price =========================>
  const productPrice = createElement("p");
  productPrice.setClass("product-card-price");
  productPrice.setInnerText(
    item.price.toLocaleString("en-US", {
      currency: "USD",
      style: "currency",
    }),
  );
  // product price =========================>

  // product discounted price =========================>
  const productDiscountedPrice = createElement("p");
  productDiscountedPrice.setClass("product-card-discounted-price");
  productDiscountedPrice.setInnerText(
    item.discountedPrice.toLocaleString("en-US", {
      currency: "USD",
      style: "currency",
    }),
  );
  // product discounted price =========================>

  containerCalculatedPrice.element.appendChild(productPrice.element);
  containerCalculatedPrice.element.appendChild(
    productDiscountPercentage.element,
  );
  containerCalculatedPrice.element.appendChild(productDiscountedPrice.element);

  // ==================== container calculated price ====================

  // product button add to cart =========================>
  const productButtonAddToCart = createElement("button");
  productButtonAddToCart.setClass("product-card-add-to-cart");
  productButtonAddToCart.setInnerText("Add To Cart");
  // product button add to cart =========================>

  productCard.element.appendChild(productThumbnail.element);
  productCard.element.appendChild(productTitle.element);
  productCard.element.appendChild(productDescription.element);
  productCard.element.appendChild(containerCalculatedPrice.element);
  productCard.element.appendChild(productButtonAddToCart.element);
  productList.element.appendChild(productCard.element);
});

// containerProduct.element.appendChild(productList.element);
main.appendChild(productList.element);
