# HTTP Client API Integration Guide

## 📋 Overview

Les APIs mock maintenant utilisent une **couche d'abstraction HTTP** (`axiosClient.js`) qui simule un vrai backend avec:
- Headers HTTP standard (`Content-Type`, `Authorization`)
- Tokens Bearer pour l'authentification
- Vérification des droits d'accès
- Simulation de latence réseau

**Avantage:** Quand tu basculeras à un vrai backend, tu changeras juste les intercepteurs dans `axiosClient.js` sans toucher au code des pages!

---

## 🔐 Authentication Flow

### 1. Login & Token Storage

```javascript
// Dans Login.jsx
const res = await authApi.login({ email, password });
// res = { token: "token_xxx", user: {...} }

localStorage.setItem("authToken", res.token);
// Token est maintenant disponible pour les requêtes

// Les endpoints admin utilisent ce token automatiquement!
```

### 2. Headers Automatiques

```javascript
// Chaque requête admin inclut:
// {
//   "Content-Type": "application/json",
//   "Authorization": "Bearer token_xxx"
// }
```

### 3. Vérification des droits

```javascript
// Si pas de token → erreur 401
// httpClient.get("/api/categories", { requireAuth: true })
// → Lance une erreur si pas authentifié
```

---

## 📌 API Endpoints

### Categories

**GET /api/categories** (public)
```javascript
const res = await categoryApi.getCategories();
// res = { categories: [...] }
```

**GET /api/categories/:id** (public)
```javascript
const res = await categoryApi.getCategoryById("cat_001");
// res = { category: {...} }
```

**POST /api/categories** (admin only)
```javascript
const res = await categoryApi.createCategory({
  name: "Nouvelle Catégorie",
  description: "Description..."
});
// res = { category: {...} }
```

**PUT /api/categories/:id** (admin only)
```javascript
const res = await categoryApi.updateCategory("cat_001", {
  name: "Updated",
  description: "Updated..."
});
// res = { category: {...} }
```

**DELETE /api/categories/:id** (admin only)
```javascript
const res = await categoryApi.deleteCategory("cat_001");
// res = { message: "Catégorie supprimée avec succès." }
```

### Products

**GET /api/products** (public)
```javascript
const res = await productApi.getProducts(page, limit);
// res = { products: [...], total, page, pages }
```

**GET /api/products/:id** (public)
```javascript
const res = await productApi.getProductById("prod_001");
// res = { product: {...} }
```

**POST /api/products** (admin only)
```javascript
const res = await productApi.createProduct({
  name: "Produit",
  description: "...",
  price: 29.99,
  categoryId: "cat_001",
  stock: 50
});
```

**PUT /api/products/:id** (admin only)
**DELETE /api/products/:id** (admin only)

### Orders

**GET /api/orders/user/:userId** (authenticated)
```javascript
const res = await orderApi.getUserOrders(userId);
// res = { orders: [...] }
```

**POST /api/orders** (authenticated)
```javascript
const res = await orderApi.createOrder({
  userId,
  items: [
    { productId: "prod_001", qty: 2, price: 24.99, name: "T-shirt" }
  ],
  deliveryAddress: "Adresse..."
});
```

**PUT /api/orders/:id/status** (admin/delivery)
```javascript
const res = await orderApi.updateOrderStatus("ord_001", "in-transit");
```

---

## 🔑 Error Handling

Tous les endpoints lancent des erreurs structurées:

```javascript
try {
  await categoryApi.createCategory({ name: "" }); // Validation fail
} catch (error) {
  console.log(error.code); // "VALIDATION_ERROR"
  console.log(error.message); // "Nom et description requis."
}
```

**Codes d'erreur standardisés:**
- `UNAUTHORIZED` - Pas de token ou token invalide
- `NOT_FOUND` - Ressource inexistante
- `VALIDATION_ERROR` - Données invalides
- `INVALID_STATUS` - Statut invalide (orders)
- `ERROR` - Erreur générique

---

## 🛠️ Configuration d'Authentification

### Pour les endpoints publics (pas de token requis)

```javascript
httpClient.get("/api/categories", {
  requireAuth: false  // ← Pas de vérification de token
})
```

### Pour les endpoints admin (token requis)

```javascript
httpClient.post("/api/categories", data, {
  requireAuth: true  // ← Vérif du token automatique
})
```

---

## 📝 Exemple: Implémenter une page Admin Complète

### 1. Liste avec chargement et suppression

```jsx
// ProductList.jsx
import { useEffect, useState } from "react";
import productApi from "../../../api/productApi";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      const res = await productApi.getProducts(1, 50);
      setProducts(res.products);
    } catch (err) {
      setError(err?.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(productId) {
    if (!confirm("Supprimer?")) return;
    
    try {
      await productApi.deleteProduct(productId);
      setProducts(products.filter(p => p.id !== productId));
    } catch (err) {
      setError(err?.message);
    }
  }

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      {error && <div className="error">{error}</div>}
      
      <table>
        <tbody>
          {products.map(prod => (
            <tr key={prod.id}>
              <td>{prod.name}</td>
              <td>{prod.price}€</td>
              <td>
                <button onClick={() => handleDelete(prod.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 🔄 Migration vers Real Backend

Quand tu auras un vrai backend, **tu n'auras besoin que de modifier `axiosClient.js`:**

```javascript
// axiosClient.js - Avant (Mock)
async get(url, config) {
  await delay(300);
  // Retourne mock data
  return { status: 200, data: null };
}

// axiosClient.js - Après (Real)
async get(url, config) {
  const response = await axios.get(`${API_URL}${url}`, {
    headers: buildHeaders(config.withAuth),
  });
  return response;
}
```

**Zéro changement** dans `categoryApi.js`, `productApi.js`, `orderApi.js` ou les pages! 🚀

---

## 📚 Notes Importantes

### Token Expiration
Les tokens expirent après:
- **Auth token:** 7 jours
- **Activation token:** 24 heures  
- **Reset token:** 1 heure

### localStorage Keys
- `authToken` - Token d'authentification
- `mock_users_db` - Données utilisateurs
- `mock_tokens_db` - Tokens actifs

### Test Credentials
```
Email: test@example.com
Password: password123
```

### Mock Delays (en ms)
- Public endpoints: 300-500ms
- Auth endpoints: 600-1000ms
- Admin endpoints: 500-800ms

---

## ✅ Checklist d'Intégration

- [x] `axiosClient.js` créé avec classe `MockHttpClient`
- [x] `categoryApi.js` utilise les endpoints HTTP
- [x] `productApi.js` utilise les endpoints HTTP
- [x] `orderApi.js` utilise les endpoints HTTP
- [x] Authentification par Bearer token
- [x] Gestion d'erreurs standardisée
- [x] Pages admin: `CategoryList`, `CategoryAdd`, `CategoryEdit`
- [ ] Pages admin produits (TODO)
- [ ] Pages admin commandes (TODO)
- [ ] Route protection / middleware (TODO)

---

Voilà! Maintenant tous tes endpoints simulent un vrai backend avec headers et tokens. C'est facile de basculer vers le vrai backend plus tard! 🎯
