/**
 * Order API
 * Uses HTTP Client abstraction layer with proper headers and tokens
 * This simulates a real backend API - easy to switch to real backend later
 */

import httpClient from "./axiosClient";

// Mock orders database (in memory for this demo)
let mockOrdersDb = [
  {
    id: "ord_001",
    userId: "user_123",
    customer: {
      name: "John Doe",
      email: "john.doe@mail.com",
      telephone: "0123456789",
    },
    items: [
      { productId: "prod_001", name: "T-shirt", qty: 2, price: 24.99 },
      { productId: "prod_002", name: "Casquette", qty: 1, price: 14.99 },
    ],
    total: 64.97,
    status: "delivered",
    createdAt: new Date("2025-11-01").toISOString(),
    address: {
      label: "12 rue Exemple, 75001 Paris",
      lat: 48.856613,
      lng: 2.352222,
    },
  },

  {
    id: "ord_002",
    userId: "user_123",
    customer: {
      name: "Lisa Maxwell",
      email: "lisa.maxwell@mail.com",
      telephone: "0123456789",
    },
    items: [{ productId: "prod_003", name: "Sweat-shirt", qty: 1, price: 39.99 }],
    total: 39.99,
    status: "in-transit",
    createdAt: new Date("2025-11-15").toISOString(),
    address: {
      label: "45 avenue Test, 75008 Paris",
      lat: 34.014914,
      lng: -6.836014,
    },
  },
];


/**
 * GET /api/orders/user/:userId
 * Get user's orders
 * @param {string} userId - User ID
 * @returns {Promise<{orders: array}>}
 */
export async function getUserOrders(userId) {
  try {
    if (!userId) {
      throw {
        code: "UNAUTHORIZED",
        message: "Authentification requise.",
      };
    }

    await httpClient.get(`/api/orders/user/${userId}`, {
      requireAuth: true,
      delay: 500,
    });

    const orders = mockOrdersDb.filter((o) => o.userId === userId);

    return { orders };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/orders/:id
 * Get order by ID
 * @param {string} orderId - Order ID
 * @param {string} userId - User ID (for authorization)
 * @returns {Promise<{order: object}>}
 */
export async function getOrderById(orderId) {
  try {

    await httpClient.get(`/api/orders/${orderId}`, {
      requireAuth: true,
      delay: 400,
    });

    const order = mockOrdersDb.find((o) => o.id === orderId );

    if (!order) {
      throw {
        code: "NOT_FOUND",
        message: "Commande introuvable.",
      };
    }

    return { order };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * POST /api/orders
 * Create order
 * @param {object} data - {userId, items, deliveryAddress}
 * @returns {Promise<{order: object}>}
 */
export async function createOrder({ userId, items, deliveryAddress }) {
  try {
    if (!userId) throw { code: "UNAUTHORIZED", message: "Authentification requise." };

    if (!deliveryAddress || !deliveryAddress.lat || !deliveryAddress.lng) {
      throw {
        code: "MISSING_ADDRESS",
        message: "Adresse de livraison invalide ou incomplète."
      };
    }

    await httpClient.post("/api/orders", {
      userId,
      items,
      deliveryAddress,
    });

    const total = items.reduce((s, i) => s + i.price * i.qty, 0);

    const newOrder = {
      id: `ord_${Date.now()}`,
      userId,
      items,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
      deliveryAddress, // now includes coords
    };

    mockOrdersDb.push(newOrder);

    return { order: newOrder };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}



/**
 * PUT /api/orders/:id/status
 * Update order status (admin/delivery)
 * @param {string} orderId - Order ID
 * @param {string} status - New status (pending, confirmed, in-transit, delivered, cancelled)
 * @returns {Promise<{order: object}>}
 */
export async function updateOrderStatus(orderId, status) {
  try {
    const validStatuses = ["pending", "confirmed", "in-transit", "delivered", "cancelled"];

    if (!validStatuses.includes(status)) {
      throw {
        code: "INVALID_STATUS",
        message: "Statut invalide.",
      };
    }

    await httpClient.put(
      `/api/orders/${orderId}/status`,
      { status },
      {
        requireAuth: true,
        delay: 500,
      }
    );

    const order = mockOrdersDb.find((o) => o.id === orderId);

    if (!order) {
      throw {
        code: "NOT_FOUND",
        message: "Commande introuvable.",
      };
    }

    order.status = status;
    if (status === "in-transit") {
      order.shippedAt = new Date().toISOString();
    }
    if (status === "delivered") {
      order.deliveredAt = new Date().toISOString();
    }

    return { order };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/orders
 * Get all orders (admin)
 * @param {number} page - Page number (default 1)
 * @param {number} limit - Items per page (default 10)
 * @returns {Promise<{orders: array, total: number, page: number, pages: number}>}
 */
export async function getAllOrders(page = 1, limit = 10) {
  try {
    await httpClient.get("/api/orders", {
      requireAuth: true,
      delay: 600,
    });

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedOrders = mockOrdersDb.slice(start, end);

    return {
      orders: paginatedOrders,
      total: mockOrdersDb.length,
      page,
      pages: Math.ceil(mockOrdersDb.length / limit),
    };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/delivery/orders
 * Get delivery orders (for delivery partners)
 * @param {string} status - Filter by status
 * @returns {Promise<{orders: array}>}
 */
export async function getDeliveryOrders(status = "in-transit") {
  try {
    await httpClient.get(`/api/delivery/orders?status=${status}`, {
      requireAuth: true,
      delay: 500,
    });

    const orders = mockOrdersDb.filter((o) => o.status === status);

    return { orders };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

export default {
  getUserOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getAllOrders,
  getDeliveryOrders,
};
