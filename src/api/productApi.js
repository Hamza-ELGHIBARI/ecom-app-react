/**
 * Product API
 * Uses HTTP Client abstraction layer with proper headers and tokens
 * This simulates a real backend API - easy to switch to real backend later
 */

import httpClient from "./axiosClient";

// Mock products database (in-memory for now)
const mockProductsDb = [
  {
    id: "prod_001",
    name: "T-shirt E-Shop Premium",
    description: "T-shirt de qualité supérieure en coton 100%",
    price: 24.99,
    image: "https://placehold.co/600x400",
    category: "cat_001",
    stock: 50,
    rating: 4.5,
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod_002",
    name: "Casquette Snapback",
    description: "Casquette ajustable avec logo brodé",
    price: 14.99,
    image: "https://placehold.co/600x400",
    category: "cat_002",
    stock: 30,
    rating: 4.2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod_003",
    name: "Sweat-shirt Cozy",
    description: "Sweat confortable et chaud pour l'hiver",
    price: 39.99,
    image: "https://placehold.co/600x400",
    category: "cat_001",
    stock: 20,
    rating: 4.7,
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod_004",
    name: "Mug E-Shop",
    description: "Mug céramique 350ml avec design exclusif",
    price: 9.99,
    image: "https://placehold.co/600x400",
    category: "cat_003",
    stock: 100,
    rating: 4.0,
    createdAt: new Date().toISOString(),
  },
];

/**
 * GET /api/products
 * Get all products with pagination
 * @param {number} page - Page number (default 1)
 * @param {number} limit - Items per page (default 10)
 * @returns {Promise<{products: array, total: number, page: number, pages: number}>}
 */
export async function getProducts(page = 1, limit = 10) {
  try {
    await httpClient.get("/api/products", {
      requireAuth: false,
      delay: 500,
    });

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedProducts = mockProductsDb.slice(start, end);

    return {
      products: paginatedProducts,
      total: mockProductsDb.length,
      page,
      pages: Math.ceil(mockProductsDb.length / limit),
    };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/products/:id
 * Get product by ID
 * @param {string} productId - Product ID
 * @returns {Promise<{product: object}>}
 */
export async function getProductById(productId) {
  try {
    await httpClient.get(`/api/products/${productId}`, {
      requireAuth: false,
      delay: 400,
    });

    const product = mockProductsDb.find((p) => p.id === productId);

    if (!product) {
      throw {
        code: "NOT_FOUND",
        message: "Produit introuvable.",
      };
    }

    return { product };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/products/search
 * Search products
 * @param {string} query - Search query
 * @returns {Promise<{products: array}>}
 */
export async function searchProducts(query) {
  try {
    await httpClient.get(`/api/products/search`, {
      requireAuth: false,
      delay: 400,
    });

    const lowerQuery = query.toLowerCase();
    const results = mockProductsDb.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );

    return { products: results };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/products/category/:categoryId
 * Get products by category
 * @param {string} categoryId - Category ID
 * @returns {Promise<{products: array}>}
 */
export async function getProductsByCategory(categoryId) {
  try {
    await httpClient.get(`/api/products/category/${categoryId}`, {
      requireAuth: false,
      delay: 400,
    });

    const products = mockProductsDb.filter((p) => p.category === categoryId);

    return { products };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * POST /api/products
 * Create new product (admin only)
 * @param {object} data - Product data
 * @returns {Promise<{product: object}>}
 */
export async function createProduct(data) {
  try {
    const { name, description, price, categoryId, stock } = data;

    if (!name || !description || !price || !categoryId) {
      throw {
        code: "VALIDATION_ERROR",
        message: "Champs requis manquants.",
      };
    }

    await httpClient.post("/api/products", data, {
      requireAuth: true,
      delay: 600,
    });

    const newProduct = {
      id: `prod_${Date.now()}`,
      ...data,
      stock: stock || 0,
      rating: 0,
      createdAt: new Date().toISOString(),
    };

    mockProductsDb.push(newProduct);

    return { product: newProduct };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * PUT /api/products/:id
 * Update product (admin only)
 * @param {string} productId - Product ID
 * @param {object} data - Updated product data
 * @returns {Promise<{product: object}>}
 */
export async function updateProduct(productId, data) {
  try {
    await httpClient.put(`/api/products/${productId}`, data, {
      requireAuth: true,
      delay: 600,
    });

    const product = mockProductsDb.find((p) => p.id === productId);

    if (!product) {
      throw {
        code: "NOT_FOUND",
        message: "Produit introuvable.",
      };
    }

    Object.assign(product, data);

    return { product };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * DELETE /api/products/:id
 * Delete product (admin only)
 * @param {string} productId - Product ID
 * @returns {Promise<{message: string}>}
 */
export async function deleteProduct(productId) {
  try {
    await httpClient.delete(`/api/products/${productId}`, {
      requireAuth: true,
      delay: 500,
    });

    const index = mockProductsDb.findIndex((p) => p.id === productId);

    if (index === -1) {
      throw {
        code: "NOT_FOUND",
        message: "Produit introuvable.",
      };
    }

    mockProductsDb.splice(index, 1);

    return { message: "Produit supprimé avec succès." };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

export default {
  getProducts,
  getProductById,
  searchProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
};
