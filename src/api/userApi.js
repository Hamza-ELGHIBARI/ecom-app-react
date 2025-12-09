/**
 * User Management API (Admin Only)
 * Admin can create, update, and delete users with different roles
 */

import httpClient from "./axiosClient";

// Mock users database (in-memory)
// This mirrors the structure from authApi.js
let mockUsersDb = null;

function getUsersDb() {
  if (!mockUsersDb) {
    try {
      mockUsersDb = JSON.parse(localStorage.getItem("mock_users_db")) || [];
    } catch (e) {
      mockUsersDb = [];
    }
  }
  return mockUsersDb;
}

function saveUsersDb(users) {
  localStorage.setItem("mock_users_db", JSON.stringify(users));
  mockUsersDb = users;
}

/**
 * GET /api/users
 * Get all users (admin only)
 * @returns {Promise<{users: array}>}
 */
export async function getAllUsers() {
  try {
    await httpClient.get("/api/users", {
      requireAuth: true,
      delay: 500,
    });

    const users = getUsersDb();
    // Return users without passwords
    return {
      users: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        activated: u.activated,
        createdAt: u.createdAt,
      })),
    };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/users/:id
 * Get user by ID (admin only)
 * @param {string} userId - User ID
 * @returns {Promise<{user: object}>}
 */
export async function getUserById(userId) {
  try {
    await httpClient.get(`/api/users/${userId}`, {
      requireAuth: true,
      delay: 300,
    });

    const users = getUsersDb();
    const user = users.find((u) => u.id === userId);

    if (!user) {
      throw {
        code: "NOT_FOUND",
        message: "Utilisateur introuvable.",
      };
    }

    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * POST /api/users
 * Create new user (admin only)
 * Used to create deliverymen or other admin users
 * @param {object} data - {name, email, password, role}
 * @returns {Promise<{user: object}>}
 */
export async function createUser({ name, email, password, role = "client" }) {
  try {
    if (!name || !email || !password) {
      throw {
        code: "VALIDATION_ERROR",
        message: "Nom, email et mot de passe requis.",
      };
    }

    if (!["client", "admin", "deliveryman"].includes(role)) {
      throw {
        code: "INVALID_ROLE",
        message: "Rôle invalide. Doit être: client, admin, ou deliveryman.",
      };
    }

    await httpClient.post(
      "/api/users",
      { name, email, password, role },
      {
        requireAuth: true, // Admin only
        delay: 600,
      }
    );

    const users = getUsersDb();

    // Check if email already exists
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw {
        code: "EMAIL_EXISTS",
        message: "Cet email est déjà enregistré.",
      };
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      password,
      role,
      activated: role === "admin" || role === "deliveryman" ? true : false, // Auto-activate admin/delivery
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsersDb(users);

    const { password: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * PUT /api/users/:id
 * Update user (admin only)
 * @param {string} userId - User ID
 * @param {object} data - Updated fields {name, email, role, activated}
 * @returns {Promise<{user: object}>}
 */
export async function updateUser(userId, data) {
  try {
    await httpClient.put(
      `/api/users/${userId}`,
      data,
      {
        requireAuth: true,
        delay: 600,
      }
    );

    const users = getUsersDb();
    const user = users.find((u) => u.id === userId);

    if (!user) {
      throw {
        code: "NOT_FOUND",
        message: "Utilisateur introuvable.",
      };
    }

    // Prevent updating password through this endpoint (use separate endpoint)
    const { password, ...safeData } = data;
    Object.assign(user, safeData);

    saveUsersDb(users);

    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * DELETE /api/users/:id
 * Delete user (admin only)
 * @param {string} userId - User ID
 * @returns {Promise<{message: string}>}
 */
export async function deleteUser(userId) {
  try {
    await httpClient.delete(`/api/users/${userId}`, {
      requireAuth: true,
      delay: 500,
    });

    const users = getUsersDb();
    const index = users.findIndex((u) => u.id === userId);

    if (index === -1) {
      throw {
        code: "NOT_FOUND",
        message: "Utilisateur introuvable.",
      };
    }

    // Prevent deleting the default admin
    if (users[index].email === "admin@ecom.local") {
      throw {
        code: "PROTECTED_USER",
        message: "Impossible de supprimer l'utilisateur admin par défaut.",
      };
    }

    users.splice(index, 1);
    saveUsersDb(users);

    return { message: "Utilisateur supprimé avec succès." };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

/**
 * GET /api/users/role/:role
 * Get users by role (admin only)
 * @param {string} role - Role filter (admin, client, deliveryman)
 * @returns {Promise<{users: array}>}
 */
export async function getUsersByRole(role) {
  try {
    await httpClient.get(`/api/users/role/${role}`, {
      requireAuth: true,
      delay: 400,
    });

    const users = getUsersDb();
    const filtered = users
      .filter((u) => u.role === role)
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        activated: u.activated,
        createdAt: u.createdAt,
      }));

    return { users: filtered };
  } catch (error) {
    throw {
      code: error.response?.data?.code || "ERROR",
      message: error.response?.data?.message || error.message,
    };
  }
}

export default {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUsersByRole,
};
