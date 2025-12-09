/**
 * Mock Authentication API
 * Simulates HTTP requests with artificial delays
 * Stores data in localStorage for persistence
 */

const STORAGE_USERS = "mock_users_db";
const STORAGE_TOKENS = "mock_tokens_db";

// Utility: simulate network latency
function delay(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Utility: generate mock token
function generateToken() {
  return `token_${Math.random().toString(36).slice(2, 15)}_${Date.now()}`;
}

// Load users from localStorage
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
  } catch (e) {
    return [];
  }
}

// Save users to localStorage
function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

// Load tokens from localStorage
function getTokens() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_TOKENS)) || {};
  } catch (e) {
    return {};
  }
}

// Save tokens to localStorage
function saveTokens(tokens) {
  localStorage.setItem(STORAGE_TOKENS, JSON.stringify(tokens));
}

/**
 * Initialize default admin user on app startup
 * This should be called once when the app loads
 */
export function initializeDefaultAdmin() {
  const users = getUsers();
  const adminExists = users.some((u) => u.email === "admin@ecom.local");

  if (!adminExists) {
    const adminUser = {
      id: "user_admin_001",
      name: "Administrator",
      email: "admin@ecom.local",
      password: "admin123",
      role: "admin",
      activated: true,
      createdAt: new Date().toISOString(),
    };
    users.push(adminUser);
    saveUsers(users);
    console.log("✅ Admin user initialized: admin@ecom.local / admin123");
  }
}

/**
 * Register a new user
 * @param {string} name - User's full name
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<{message: string, activationToken: string}>}
 */
export async function register({ name, email, password }) {
  await delay(1000);

  const users = getUsers();

  // Check if email already exists
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw {
      code: "EMAIL_EXISTS",
      message: "Cet email est déjà enregistré.",
    };
  }

  // Validate password
  if (password.length < 6) {
    throw {
      code: "PASSWORD_TOO_SHORT",
      message: "Le mot de passe doit contenir au moins 6 caractères.",
    };
  }

  // Create new user with default "client" role
  const newUser = {
    id: `user_${Date.now()}`,
    name,
    email,
    password, // In real app, this would be hashed!
    role: "client", // Default role for new registrations
    activated: false,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  // Generate activation token
  const activationToken = generateToken();
  const tokens = getTokens();
  tokens[activationToken] = {
    type: "activation",
    email,
    createdAt: Date.now(),
    expiresIn: 24 * 60 * 60 * 1000, // 24h
  };
  saveTokens(tokens);

  return {
    message: "Inscription réussie. Vérifiez votre email pour activer votre compte.",
    activationToken,
  };
}

/**
 * Activate account with token
 * @param {string} token - Activation token
 * @returns {Promise<{message: string, user: object}>}
 */
export async function activateAccount(token) {
  await delay(600);
  const tokens = getTokens();
  const tokenData = tokens[token];

  if (!tokenData || tokenData.type !== "activation") {
    throw {
      code: "INVALID_TOKEN",
      message: "Token d'activation invalide ou expiré.",
    };
  }

  // Check expiration
  if (Date.now() - tokenData.createdAt > tokenData.expiresIn) {
    delete tokens[token];
    saveTokens(tokens);
    throw {
      code: "TOKEN_EXPIRED",
      message: "Token d'activation expiré.",
    };
  }

  // Find and activate user
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === tokenData.email.toLowerCase());

  if (!user) {
    throw {
      code: "USER_NOT_FOUND",
      message: "Utilisateur introuvable.",
    };
  }

  user.activated = true;
  saveUsers(users);

  // Remove token
  delete tokens[token];
  saveTokens(tokens);

  return {
    message: "Compte activé avec succès!",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role, // Include role
    },
  };
}

/**
 * Login user
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Promise<{token: string, user: object}>}
 */
export async function login({ email, password }) {
  await delay(900);

  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    throw {
      code: "INVALID_CREDENTIALS",
      message: "Email ou mot de passe incorrect.",
    };
  }

  if (user.password !== password) {
    throw {
      code: "INVALID_CREDENTIALS",
      message: "Email ou mot de passe incorrect.",
    };
  }

  if (!user.activated) {
    throw {
      code: "ACCOUNT_NOT_ACTIVATED",
      message: "Compte non activé. Vérifiez votre email.",
    };
  }

  // Generate auth token with role
  const authToken = generateToken();
  const tokens = getTokens();
  tokens[authToken] = {
    type: "auth",
    userId: user.id,
    email: user.email,
    role: user.role, // Include role in token
    createdAt: Date.now(),
    expiresIn: 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  saveTokens(tokens);

  return {
    token: authToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role, // Include role in response
    },
  };
}

/**
 * Reset password - send reset token to email
 * @param {string} email - User's email
 * @returns {Promise<{message: string, resetToken: string}>}
 */
export async function resetPassword(email) {
  await delay(700);

  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    throw {
      code: "USER_NOT_FOUND",
      message: "Aucun compte associé à cet email.",
    };
  }

  // Generate reset token
  const resetToken = generateToken();
  const tokens = getTokens();
  tokens[resetToken] = {
    type: "reset",
    userId: user.id,
    email: user.email,
    createdAt: Date.now(),
    expiresIn: 60 * 60 * 1000, // 1 hour
  };
  saveTokens(tokens);

  return {
    message: "Un lien de réinitialisation a été envoyé à votre email.",
    resetToken, // In real app, never return this!
  };
}

/**
 * Confirm password reset with token
 * @param {string} token - Reset token
 * @param {string} newPassword - New password
 * @returns {Promise<{message: string}>}
 */
export async function confirmReset(token, newPassword) {
  await delay(600);

  const tokens = getTokens();
  const tokenData = tokens[token];

  if (!tokenData || tokenData.type !== "reset") {
    throw {
      code: "INVALID_TOKEN",
      message: "Token de réinitialisation invalide ou expiré.",
    };
  }

  // Check expiration
  if (Date.now() - tokenData.createdAt > tokenData.expiresIn) {
    delete tokens[token];
    saveTokens(tokens);
    throw {
      code: "TOKEN_EXPIRED",
      message: "Token expiré.",
    };
  }

  if (newPassword.length < 6) {
    throw {
      code: "PASSWORD_TOO_SHORT",
      message: "Le mot de passe doit contenir au moins 6 caractères.",
    };
  }

  // Update user password
  const users = getUsers();
  const user = users.find((u) => u.id === tokenData.userId);

  if (!user) {
    throw {
      code: "USER_NOT_FOUND",
      message: "Utilisateur introuvable.",
    };
  }

  user.password = newPassword;
  saveUsers(users);

  // Remove token
  delete tokens[token];
  saveTokens(tokens);

  return {
    message: "Mot de passe réinitialisé avec succès!",
  };
}

/**
 * Verify token validity
 * @param {string} token - Auth token
 * @returns {boolean}
 */
export async function verifyToken(token) {
  await delay(200);

  const tokens = getTokens();
  const tokenData = tokens[token];

  if (!tokenData || tokenData.type !== "auth") {
    return false;
  }

  // Check expiration
  if (Date.now() - tokenData.createdAt > tokenData.expiresIn) {
    delete tokens[token];
    saveTokens(tokens);
    return false;
  }

  return true;
}

/**
 * Get current user by token
 * @param {string} token - Auth token
 * @returns {Promise<{user: object}>}
 */
export async function getCurrentUser(token) {
  await delay(300);

  const tokens = getTokens();
  const tokenData = tokens[token];

  if (!tokenData || tokenData.type !== "auth") {
    throw {
      code: "INVALID_TOKEN",
      message: "Token invalide.",
    };
  }

  const users = getUsers();
  const user = users.find((u) => u.id === tokenData.userId);

  if (!user) {
    throw {
      code: "USER_NOT_FOUND",
      message: "Utilisateur introuvable.",
    };
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role, // Include role in response
    },
  };
}

/**
 * Logout (invalidate token)
 * @param {string} token - Auth token
 * @returns {Promise<{message: string}>}
 */
export async function logout(token) {
  await delay(200);

  const tokens = getTokens();
  if (tokens[token]) {
    delete tokens[token];
    saveTokens(tokens);
  }

  return { message: "Déconnecté avec succès." };
}

export default {
  register,
  activateAccount,
  login,
  resetPassword,
  confirmReset,
  verifyToken,
  getCurrentUser,
  logout,
};
