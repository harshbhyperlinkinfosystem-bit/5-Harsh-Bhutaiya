import Product from "../../../../database/models/product.js";

// GET PRODUCTS 
export const fetchProducts = async (filters) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    minRating,
    inStock,
    sortBy,
    page = 1,
    limit = 12,
  } = filters;

  const query = {};

  if (search) query.$text = { $search: search };

  if (category && category !== "All") query.category = category;

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (minRating) query.rating = { $gte: Number(minRating) };

  if (inStock === "true") query.stock = { $gt: 0 };

  // Sorting
  let sort = {};
  switch (sortBy) {
    case "price-low":
      sort = { price: 1 };
      break;
    case "price-high":
      sort = { price: -1 };
      break;
    case "rating":
      sort = { rating: -1 };
      break;
    case "popular":
      sort = { numReviews: -1 };
      break;
    case "newest":
      sort = { createdAt: -1 };
      break;
    default:
      sort = { createdAt: -1 };
  }

  const pageNum = Number(page);
  const limitNum = Number(limit);
  const skip = (pageNum - 1) * limitNum;

  const products = await Product.find(query)
    .sort(sort)
    .limit(limitNum)
    .skip(skip);

  const count = await Product.countDocuments(query);

  return {
    products,
    page: pageNum,
    pages: Math.ceil(count / limitNum),
    total: count,
  };
};

// GET PRODUCT BY ID 
export const fetchProductById = async (id) => {
  return await Product.findById(id);
};

// GET DISTINCT CATEGORIES 
export const fetchCategories = async () => {
  return await Product.distinct("category");
};

// CREATE PRODUCT 
export const createNewProduct = async (data) => {
  return await Product.create(data);
};

//  UPDATE PRODUCT 
export const updateExistingProduct = async (id, data) => {
  return await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

// DELETE PRODUCT 
export const removeProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};

// UPDATE STOCK 
export const reduceStock = async (id, quantity) => {
  const product = await Product.findById(id);
  if (!product) return null;

  product.stock -= quantity;

  if (product.stock < 0) return "INSUFFICIENT";

  await product.save();
  return product;
};
