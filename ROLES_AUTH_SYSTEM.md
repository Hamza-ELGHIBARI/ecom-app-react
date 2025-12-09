# 🔐 Système de Rôles & Authentification

## 📋 Vue d'ensemble

Le système d'authentification implémente:
- ✅ **Admin par défaut** - Injecté au démarrage de l'app
- ✅ **3 rôles** - admin, client, deliveryman
- ✅ **Token Bearer** - Inclut le rôle
- ✅ **ProtectedRoute** - Protège les routes par rôle
- ✅ **useAuth Hook** - Accès facile aux user/role

---

## 👥 Utilisateurs & Rôles

### 1. Admin (Créé par défaut)
```
Email: admin@ecom.local
Password: admin123
Rôle: admin

Permissions:
- Gérer catégories (CRUD)
- Gérer produits (CRUD)
- Gérer commandes (liste, détails, changement statut)
- Gérer utilisateurs (créer deliverymen, etc.)
```

### 2. Client (Inscription publique)
```
Auto-créé lors de l'inscription
Rôle: client

Permissions:
- Voir produits/catégories
- Ajouter au panier
- Passer commandes
- Consulter ses commandes
```

### 3. Deliveryman (Créé par admin)
```
Email: livraison@ecom.local (exemple)
Password: (défini par admin)
Rôle: deliveryman

Permissions:
- Voir commandes en attente de livraison
- Mettre à jour statut des commandes
- Consulter les détails de livraison
```

---

## 🛠️ Architecture & Fichiers

### Fichiers Modifiés

**`src/api/authApi.js`**
```javascript
// Nouvelle fonction pour initialiser l'admin
initializeDefaultAdmin()

// Register crée maintenant des users avec role: "client"
register({ name, email, password })

// Login retourne le role dans le token et user
login({ email, password })
// Retour: { token, user: { id, name, email, role } }

// getCurrentUser inclut le role
getCurrentUser(token)
// Retour: { user: { id, name, email, role } }
```

### Fichiers Créés

**`src/api/userApi.js`**
```javascript
// Admin gère les utilisateurs
getAllUsers()           // Liste tous les users
getUserById(userId)     // Get user spécifique
createUser({...})       // Créer admin/deliveryman
updateUser(userId, {})  // Modifier user
deleteUser(userId)      // Supprimer user
getUsersByRole(role)    // Filtrer par rôle
```

**`src/hooks/useAuth.js`**
```javascript
// Hook pour accéder à l'authentification dans les components
const { user, role, isAuthenticated, loading, logout } = useAuth()

// Exemple:
if (role !== "admin") {
  return <Navigate to="/login" />
}
```

**`src/components/common/ProtectedRoute.jsx`**
```javascript
// Protéger les routes par rôle
<Route path="/admin/*" element={
  <ProtectedRoute requiredRole="admin">
    <AdminRoutes />
  </ProtectedRoute>
} />
```

---

## 🧪 Scénarios de Test

### Scenario 1: Login Admin

```
1. Aller à /login
2. Email: admin@ecom.local
3. Password: admin123
4. Cliquer "Se connecter"
5. Redirection vers /admin/ (si route protégée)
6. Token est sauvegardé avec role: "admin"
```

### Scenario 2: Inscription Client

```
1. Aller à /register
2. Remplir le formulaire
3. Email: client@example.com
4. Password: password123
5. Cliquer "S'inscrire"
6. Recevoir activation token
7. Cliquer "Activer le compte"
8. Activation réussie
9. Login avec les credentials
10. Role est automatiquement "client"
```

### Scenario 3: Admin Crée Deliveryman

```
1. Login en tant qu'admin
2. Aller à /admin/users (TODO - page à créer)
3. Cliquer "+ Ajouter utilisateur"
4. Remplir: name, email, password
5. Sélectionner role: "deliveryman"
6. Cliquer "Créer"
7. Deliveryman peut maintenant se connecter
```

---

## 🔑 Comment Utiliser dans les Components

### Avec le Hook useAuth

```jsx
import useAuth from "../hooks/useAuth";

export default function AdminDashboard() {
  const { user, role, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (role !== "admin") {
    return <div>Accès non autorisé</div>;
  }

  return (
    <div>
      <h1>Admin: {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Avec ProtectedRoute (optionnel)

```jsx
// Dans App.js ou router
<Route
  path="/admin/*"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminRoutes />
    </ProtectedRoute>
  }
/>
```

### Appeler userApi depuis Admin

```jsx
import userApi from "../api/userApi";

async function createDeliveryman() {
  try {
    const res = await userApi.createUser({
      name: "Jean Livraison",
      email: "jean@delivery.com",
      password: "secure123",
      role: "deliveryman"
    });
    console.log("Deliveryman créé:", res.user);
  } catch (err) {
    console.error("Erreur:", err.message);
  }
}
```

---

## 📊 Structure du Token

Le token Bearer inclut maintenant le rôle:

```javascript
{
  type: "auth",
  userId: "user_123456",
  email: "user@example.com",
  role: "admin", // NEW!
  createdAt: 1701907200000,
  expiresIn: 604800000 // 7 days
}
```

---

## ✅ Checklist Implémentation

- [x] Admin par défaut créé au démarrage
- [x] Register crée users avec role: "client"
- [x] Token inclut le role
- [x] getUserByRole() function
- [x] useAuth hook créé
- [x] ProtectedRoute component créé
- [x] userApi.js créé (CRUD utilisateurs)
- [ ] Page admin "Utilisateurs" (TODO)
- [ ] Page admin "Deliverymen" (TODO)
- [ ] Routes protégées par rôle (TODO)
- [ ] Messages d'accès refusé (TODO)

---

## 🚀 Prochaines Étapes

1. **Créer page admin "Utilisateurs"**
   - Liste des users
   - Créer/modifier/supprimer
   - Filtrer par rôle

2. **Protéger les routes**
   - Wrapper /admin/* avec ProtectedRoute
   - Wrapper /delivery/* avec ProtectedRoute

3. **Mettre à jour Header**
   - Afficher user.name et role
   - Afficher logout button

4. **Créer page admin Dashboard**
   - Stats: nb users, commandes, etc.
   - Quick actions

---

## 🔐 Notes de Sécurité

⚠️ **Ceci est une simulation MOCK**

En production:
- Tokens doivent être signés (JWT)
- Passwords hashen avec bcrypt
- HTTPS obligatoire
- CORS configuré
- Refresh tokens
- Rate limiting

Pour maintenant, le système mock est **suffisant pour le développement frontend**! 🎯
