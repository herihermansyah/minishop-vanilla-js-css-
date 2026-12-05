import { renderCartItems } from "../components/shoppingCart.js";
import { updateBadgeCount } from "../components/ui/userAction.js";
import calculateDiscountedPrice from "../utils/calculateDiscounted.js";

// ======================== cart manage ========================
// > add items empty array and contains with a new items
// > add to cart
// > save to local storage
// > clear all cart
// > render cart
// > increase quantity
// > decrease quantity
// > calculated total quantity
// > calculated total payment

class CartMangage {
  constructor() {
    const saved = localStorage.getItem("cart");
    this.items = saved ? JSON.parse(saved) : [];
  }

  // add to cart ==============================>
  addToCart(products) {
    const existItem = this.items.find((item) => item.id === products.id);

    const finalPrice = calculateDiscountedPrice(
      products.price,
      products.discountPercentage,
    );

    if (existItem) {
      const maxStock = existItem.stock ?? products.stock;
      if (existItem.quantity >= maxStock) {
        window.alert("stock full");
        return;
      }
      existItem.quantity += 1;
      existItem.totalPrice = existItem.quantity * existItem.discountedPrice;
    } else {
      this.items.push({
        id: products.id,
        thumbnail: products.thumbnail,
        title: products.title,
        discountedPrice: finalPrice,
        quantity: 1,
        stock: products.stock,
        totalPrice: finalPrice,
      });
    }
    this.save();
    this.renderCart();
  }
  // add to cart ==============================>

  // increase quantity ==============================>
  increaseQuantity(products) {
    const findItem = this.items.find((item) => item.id === products.id);
    if (findItem) {
      const maxStock = findItem.stock ?? products.stock;
      if (findItem.quantity >= maxStock) {
        window.alert("stock full");
        return;
      }
      findItem.quantity += 1;
      findItem.totalPrice = findItem.quantity * findItem.discountedPrice;
    }

    this.save();
    this.renderCart();
  }
  // increase quantity ==============================>

  // decrease quantity ==============================>
  decreaseQuantity(products) {
    const findItem = this.items.find((item) => item.id === products.id);

    if (findItem) {
      if (findItem.quantity === 1) {
        this.items = this.items.filter((item) => item.id !== products.id);
      }
      findItem.quantity -= 1;
      findItem.totalPrice = findItem.quantity * findItem.discountedPrice;
    }

    this.save();
    this.renderCart();
  }
  // decrease quantity ==============================>

  // save to local storage ==============================>
  save() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }
  // save to local storage ==============================>

  // remove all cart local storage ==============================>
  removeAllCart() {
    this.items = [];
    localStorage.removeItem("cart");
    this.renderCart();
  }
  // remove all cart local storage ==============================>

  // render cart  ==============================>
  renderCart() {
    renderCartItems(this.items);
    updateBadgeCount(this.totalQuantity());
  }
  // render cart  ==============================>

  // total quantity  ==============================>
  totalQuantity() {
    return this.items.reduce((acc, item) => {
      return acc + item.quantity;
    }, 0);
  }
  // total quantity  ==============================>

  // total payment  ==============================>
  totalPayment() {
    return this.items.reduce((acc, item) => {
      return acc + (item.totalPrice || 0);
    }, 0);
  }
  // total payment  ==============================>
}

const cartItems = new CartMangage();

export { cartItems };
