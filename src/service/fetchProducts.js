import fetchData from "./api.js";

async function fetchProducts() {
  try {
    const response = await fetchData("products");
    if (!response) {
      throw new Error("Failed to fetch products");
    }
    const data = await response;
    return data.products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

const products = await fetchProducts();

export default products;
