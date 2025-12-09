# Guide des APIs Mock

Ce projet utilise des APIs mockées stockées dans le dossier `src/api/` pour simuler les réponses d'un backend réel. Tous les appels simulent un délai réseau avec `setTimeout`.

## 📋 APIs Disponibles

### 1. **authApi.js** - Authentification

Gère l'inscription, la connexion, l'activation et la réinitialisation de mot de passe.

#### Fonctions Exportées

- `register({ name, email, password })` - Inscription (1000ms)
  - Vérifie l'email unique
  - Génère un token d'activation
  - Retour: `{ message, activationToken }`
  
- `activateAccount(token)` - Activation de compte (600ms)
  - Valide et consume le token
  - Active l'utilisateur
  - Retour: `{ message, user }`

- `login({ email, password })` - Connexion (900ms)
  - Vérifie email/password
  - Vérifie activation
  - Génère un token auth
  - Retour: `{ token, user }`

- `resetPassword(email)` - Demande réinitialisation (700ms)
  - Génère un reset token (1h d'expiration)
  - Retour: `{ message, resetToken }`

- `confirmReset(token, newPassword)` - Confirme nouvelle mot de passe (600ms)
  - Valide le token
  - Met à jour le mot de passe
  - Retour: `{ message }`

- `verifyToken(token)` - Vérifie un token (200ms)
  - Retour: `boolean`

- `getCurrentUser(token)` - Récupère l'utilisateur actuel (300ms)
  - Retour: `{ user }`

- `logout(token)` - Déconnexion (200ms)
  - Invalide le token
  - Retour: `{ message }`

**Stockage**: localStorage (`mock_users_db`, `mock_tokens_db`)

---

### 2. **productApi.js** - Produits

Gère la listing, recherche et détails des produits.

#### Fonctions Exportées

- `getProducts(page, limit)` - Liste paginée (700ms)
  - Retour: `{ products, total, page, pages }`

- `getProductById(productId)` - Détail produit (500ms)
  - Retour: `{ product }`

- `searchProducts(query)` - Recherche (600ms)
  - Cherche dans nom et description
  - Retour: `{ products }`

- `getProductsByCategory(categoryId)` - Par catégorie (600ms)
  - Retour: `{ products }`

**Données**: 4 produits mockés (T-shirt, casquette, sweat, mug)

---

### 3. **categoryApi.js** - Catégories

Gère la liste et gestion des catégories.

#### Fonctions Exportées

- `getCategories()` - Liste tout (400ms)
  - Retour: `{ categories }`

- `getCategoryById(categoryId)` - Détail (300ms)
  - Retour: `{ category }`

- `createCategory({ name, description })` - Création (800ms)
  - Retour: `{ category }`

- `updateCategory(categoryId, updates)` - Modification (700ms)
  - Retour: `{ category }`

- `deleteCategory(categoryId)` - Suppression (600ms)
  - Retour: `{ message }`

**Données**: 4 catégories mockées (Vêtements, Accessoires, Mugs, Livres)

---

### 4. **orderApi.js** - Commandes

Gère les commandes client et delivery.

#### Fonctions Exportées

- `getUserOrders(userId)` - Commandes utilisateur (700ms)
  - Retour: `{ orders }`

- `getOrderById(orderId, userId)` - Détail commande (600ms)
  - Retour: `{ order }`

- `createOrder({ userId, items, deliveryAddress })` - Création (1000ms)
  - Retour: `{ order }`

- `updateOrderStatus(orderId, status)` - Mise à jour statut (600ms)
  - Statuts valides: `pending`, `confirmed`, `in-transit`, `delivered`, `cancelled`
  - Retour: `{ order }`

- `getAllOrders(page, limit)` - Admin: liste tout (800ms)
  - Retour: `{ orders, total, page, pages }`

- `getDeliveryOrders(status)` - Delivery: commandes (700ms)
  - Retour: `{ orders }`

**Données**: 2 commandes mockées

---

## 🧪 Scénarios de Test

### Enregistrement & Activation

1. Aller sur `/register`
2. Remplir le formulaire
3. Cliquer "S'inscrire"
4. Copier le `activationToken` affiché
5. Aller sur `/activate-account?token=VOTRE_TOKEN`
6. Compte activé ✓

### Connexion

1. Aller sur `/login`
2. Email: un email enregistré et activé
3. Mot de passe: celui utilisé à l'inscription
4. Redirection vers `/client/`
5. Token stocké dans localStorage: `auth_token`

### Réinitialisation Mot de Passe

1. Aller sur `/reset-password`
2. Entrer un email
3. Copier le `resetToken` affiché
4. (Futur) Utiliser le token pour confirmer nouveau mot de passe

---

## 💾 Stockage Persistant

Tous les mocks utilisent **localStorage** pour la persistence:

- **`mock_users_db`** - JSON des utilisateurs
- **`mock_tokens_db`** - JSON des tokens (activation, reset, auth)

Pour réinitialiser les données en dev:
```javascript
localStorage.clear(); // ⚠️ Efface tout!
// Ou sélectivement:
localStorage.removeItem('mock_users_db');
localStorage.removeItem('mock_tokens_db');
```

---

## ⏱️ Délais Simulés

Les délais simulent une latence réseau réaliste:

| API | Délai |
|-----|-------|
| Vérification token | 200ms |
| Category by ID | 300ms |
| Get user | 300ms |
| Get categories | 400ms |
| Get product | 500ms |
| Login / Activate | 600-900ms |
| Get orders | 700ms |
| Get products | 700ms |
| Reset password | 700ms |
| Create category | 800ms |
| Get all orders | 800ms |
| Register | 1000ms |
| Create order | 1000ms |

---

## 🔄 Intégration avec Redux/Hooks

### Utilisation Simple

```javascript
import authApi from '../api/authApi';

// Dans un composant
async function login(email, password) {
  try {
    const res = await authApi.login({ email, password });
    localStorage.setItem('auth_token', res.token);
    // Rediriger...
  } catch (err) {
    // Afficher erreur
  }
}
```

### Prochaines Étapes

- Intégrer avec Redux (`authSlice`) pour état global
- Créer des hooks custom (`useAuth`, `useCart`)
- Implémenter middleware d'authentification (route protégées)
- Remplacer mocks par vraies APIs (backend express/fastapi)

---

## ⚠️ Limitations Connues

1. **Pas de vraie sécurité** - mots de passe pas hashés
2. **localStorage seulement** - données perdues au clear
3. **Pas de vraie email** - tokens montrés en frontend (dev only!)
4. **Pas de vraie pagination** - slice simple

---

## 🚀 Migration vers Backend Réel

Pour remplacer les mocks par un vrai backend:

1. Remplacer appels `authApi.login()` par `fetch()` ou `axios`
2. Mettre à point les URLs (ex: `http://localhost:5000/api/auth/login`)
3. Adapter la structure des réponses si nécessaire
4. Les pages/composants resteront inchangés (même interface) ✓

---

**Fait le 4 décembre 2025** | Branche: `mock-service`
