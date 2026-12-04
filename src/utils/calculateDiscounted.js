export default function calculateDiscountedPrice(price, discountPercentage) {
  const discounted = price - (price * discountPercentage) / 100;
  return Number(discounted.toFixed(2));
}
