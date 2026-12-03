export default function calculateDiscountedPrice(price, discountPercentage) {
  const discounted = price - (price * discountPercentage) / 100;
  return discounted.toFixed(2);
}
