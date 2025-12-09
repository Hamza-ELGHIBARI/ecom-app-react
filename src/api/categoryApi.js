/**
 * Category API
 * Uses HTTP Client abstraction layer with proper headers and tokens
 * This simulates a real backend API - easy to switch to real backend later
 */

import httpClient from "./axiosClient";

// Mock categories database (in-memory for now)
const mockCategoriesDb = [
  {
    id: "cat_001",
    name: "Vêtements",
    description: "T-shirts, pulls, pantalons, etc.",
    icon: "👕",
    createdAt: new Date().toISOString(),
  },
  {
    id: "cat_002",
    name: "Accessoires",
    description: "Casquettes, chapeaux, écharpes, etc.",
    icon: "🧢",
    createdAt: new Date().toISOString(),
  },
  {
    id: "cat_003",
    name: "Mugs & Tasses",
    description: "Mugs, tasses, gobelets personnalisés",
    icon: "☕",
    createdAt: new Date().toISOString(),
  },
  {
    id: "cat_004",
    name: "Livres",
    description: "Livres et guides",
    icon: "📚",
    createdAt: new Date().toISOString(),
  },
];

/**
 * GET /api/categories
 * Get all categories
 * @returns {Promise<{categories: array}>}
 */
export async function getCategories() {
  try {
    await httpClient.get("/api/categories", {
      requireAuth: false, // Public endpoint
      delay: 400,
    });

    return { categories: mockCategoriesDb };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/categories/:id
 * Get category by ID
 * @param {string} categoryId - Category ID
 * @returns {Promise<{category: object}>}
 */
export async function getCategoryById(categoryId) {
  try {
    await httpClient.get(`/api/categories/${categoryId}`, {
      requireAuth: false,
      delay: 300,
    });

    const category = mockCategoriesDb.find((c) => c.id === categoryId);

    if (!category) {
      throw {
        code: "NOT_FOUND",
        message: "Catégorie introuvable.",
      };
    }

    return { category };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * POST /api/categories
 * Create new category (admin only)
 * @param {object} data - {name, description}
 * @returns {Promise<{category: object}>}
 */
export async function createCategory({ name, description }) {
  try {
    if (!name || !description) {
      throw {
        code: "VALIDATION_ERROR",
        message: "Nom et description requis.",
      };
    }

    await httpClient.post(
      "/api/categories",
      { name, description },
      {
        requireAuth: true, // Admin endpoint
        delay: 600,
      }
    );

    const newCategory = {
      id: `cat_${Date.now()}`,
      name,
      description,
      icon: "📦",
      createdAt: new Date().toISOString(),
    };

    mockCategoriesDb.push(newCategory);

    return { category: newCategory };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * PUT /api/categories/:id
 * Update category (admin only)
 * @param {string} categoryId - Category ID
 * @param {object} data - {name, description}
 * @returns {Promise<{category: object}>}
 */
export async function updateCategory(categoryId, { name, description }) {
  try {
    if (!name || !description) {
      throw {
        code: "VALIDATION_ERROR",
        message: "Nom et description requis.",
      };
    }

    await httpClient.put(
      `/api/categories/${categoryId}`,
      { name, description },
      {
        requireAuth: true,
        delay: 600,
      }
    );

    const category = mockCategoriesDb.find((c) => c.id === categoryId);

    if (!category) {
      throw {
        code: "NOT_FOUND",
        message: "Catégorie introuvable.",
      };
    }

    category.name = name;
    category.description = description;

    return { category };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * DELETE /api/categories/:id
 * Delete category (admin only)
 * @param {string} categoryId - Category ID
 * @returns {Promise<{message: string}>}
 */
export async function deleteCategory(categoryId) {
  try {
    await httpClient.delete(`/api/categories/${categoryId}`, {
      requireAuth: true,
      delay: 500,
    });

    const index = mockCategoriesDb.findIndex((c) => c.id === categoryId);

    if (index === -1) {
      throw {
        code: "NOT_FOUND",
        message: "Catégorie introuvable.",
      };
    }

    mockCategoriesDb.splice(index, 1);

    return { message: "Catégorie supprimée avec succès." };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

export default {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
