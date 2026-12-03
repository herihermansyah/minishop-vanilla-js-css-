// ======================== cart manage ========================
// > add items empty array and contains with a new items
// > add to cart

import { renderCartItems } from "../components/shoppingCart.js";

class CartMangage {
  constructor() {
    const saved = localStorage.getItem("cart");
    this.items = saved ? JSON.parse(saved) : [];
  }

  addToCart(products) {
    const existItem = this.items.find((item) => item.id === products.id);

    if (existItem) {
      existItem.quantity += 1;
      existItem.totalPrice = existItem.quantity * existItem.discountedPrice;
    } else {
      this.items.push({
        id: products.id,
        thumbnail: products.thumbnail,
        title: products.title,
        discountedPrice: products.price,
        quantity: 1,
        totalPrice: products.price,
      });
    }
    this.save();
    this.renderCart();
  }

  save() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }

  renderCart() {
    renderCartItems(this.items);
  }
}

const cartItems = new CartMangage();

export { cartItems };
