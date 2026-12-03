const BASE_URL = "https://dummyjson.com";

export default async function fetchData(data) {
  try {
    const response = await fetch(`${BASE_URL}/${data}`);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}
