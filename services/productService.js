const Product = require("../models/product");

// Temporarily hidden from the public catalogue. Product records remain in
// the database and can be restored by removing a name from this list.
const HIDDEN_PRODUCT_NAMES = new Set([
  "turmeric powder",
  "african wellness spice",
  "african wellness spice blend",
  "africa wellness spice blend",
  "ground ginger",
  "neem powder",
  "herbal wellness tea",
  "natural glow skincare set",
  "rosemary hair oil",
  "herbal growth blend",
  "herbal hair growth blend",
  "growth and shine hair oil",
  "growth shine hair oil",
  "black seed oil",
  "castor oil"
]);

const normalizeProductName = (name = "") =>
  name.toLowerCase().replace(/[^a-z0-9]/g, "");

const HIDDEN_PRODUCT_KEYS = new Set(
  [...HIDDEN_PRODUCT_NAMES].map(normalizeProductName)
);

const isPublicProduct = (product) =>
  !HIDDEN_PRODUCT_KEYS.has(normalizeProductName(product.name));

const getProducts = async () => {
  const products = await Product.findAll();
  return products.filter(isPublicProduct);
};

const getProductById = async (id) => {
  const product = await Product.findByPk(id);
  return product && isPublicProduct(product) ? product : null;
};

const createProduct = async (productData) => {
  return await Product.create(productData);
};

const updateProduct = async (id, productData) => {
  const product = await Product.findByPk(id);

  if (!product) {
    throw new Error("Product not found");
  }

  await product.update(productData);
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);

  if (!product) {
    throw new Error("Product not found");
  }

  await product.destroy();
  return true;
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
