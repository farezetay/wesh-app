import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import db from "./database.js";
import { auth } from "./middleware/auth.js";

const app = express();

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

app.use(cors());
app.use(express.json());


// ============================================================
// PRODUCTS
// ============================================================

// Tous les produits
app.get("/api/products", (req, res) => {
  const products = db.prepare(`
    SELECT
      id,
      title,
      description,
      price,
      photo,
      created_at
    FROM products
    ORDER BY id DESC
  `).all();

  res.json(products);
});

// Ajouter un produit
app.post("/api/products", auth, (req, res) => {
  const {
    title,
    description,
    price,
    photo
  } = req.body;

  // Vérification des données
  if (!title || price === undefined) {
    return res.status(400).json({
      error: "Le titre et le prix sont obligatoires"
    });
  }

  if (isNaN(price) || Number(price) < 0) {
    return res.status(400).json({
      error: "Le prix doit être un nombre positif"
    });
  }

  const result = db.prepare(`
    INSERT INTO products (
      title,
      description,
      price,
      photo
    )
    VALUES (?, ?, ?, ?)
  `).run(
    title,
    description || null,
    Number(price),
    photo || null
  );

  const product = db.prepare(`
    SELECT
      id,
      title,
      description,
      price,
      photo,
      created_at
    FROM products
    WHERE id = ?
  `).get(result.lastInsertRowid);

  res.status(201).json(product);
});


// Un produit
app.get("/api/products/:id", (req, res) => {
  const product = db.prepare(`
    SELECT
      id,
      title,
      description,
      price,
      photo,
      created_at
    FROM products
    WHERE id = ?
  `).get(req.params.id);

  if (!product) {
    return res.status(404).json({
      error: "Produit introuvable"
    });
  }

  res.json(product);
});


// ============================================================
// AUTHENTICATION
// ============================================================

// Inscription
app.post("/api/auth/register", async (req, res) => {
  const {
    first_name,
    last_name,
    email,
    password
  } = req.body;

  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({
      error: "Tous les champs sont obligatoires"
    });
  }

  const existingUser = db.prepare(`
    SELECT id
    FROM users
    WHERE email = ?
  `).get(email);

  if (existingUser) {
    return res.status(409).json({
      error: "Cette adresse email est déjà utilisée"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const result = db.prepare(`
    INSERT INTO users (
      first_name,
      last_name,
      email,
      password
    )
    VALUES (?, ?, ?, ?)
  `).run(
    first_name,
    last_name,
    email,
    hashedPassword
  );

  const user = {
    id: result.lastInsertRowid,
    first_name,
    last_name,
    email
  };

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email
    },
    JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.status(201).json({
    user,
    token
  });
});


// Connexion
app.post("/api/auth/login", async (req, res) => {
  const {
    email,
    password
  } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email et mot de passe obligatoires"
    });
  }

  const user = db.prepare(`
    SELECT *
    FROM users
    WHERE email = ?
  `).get(email);

  if (!user) {
    return res.status(401).json({
      error: "Email ou mot de passe incorrect"
    });
  }

  const passwordIsValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordIsValid) {
    return res.status(401).json({
      error: "Email ou mot de passe incorrect"
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email
    },
    JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.json({
    user: {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email
    },
    token
  });
});


// ============================================================
// USER
// ============================================================

// Informations de l'utilisateur connecté
app.get("/api/me", auth, (req, res) => {
  const user = db.prepare(`
    SELECT
      id,
      first_name,
      last_name,
      email,
      created_at
    FROM users
    WHERE id = ?
  `).get(req.user.id);

  if (!user) {
    return res.status(404).json({
      error: "Utilisateur introuvable"
    });
  }

  res.json(user);
});


// ============================================================
// FAVORITES
// ============================================================

// Récupérer mes favoris
app.get("/api/favorites", auth, (req, res) => {
  const favorites = db.prepare(`
    SELECT
      p.id,
      p.title,
      p.description,
      p.price,
      p.photo,
      p.created_at
    FROM favorites f
    INNER JOIN products p
      ON p.id = f.product_id
    WHERE f.user_id = ?
    ORDER BY p.id DESC
  `).all(req.user.id);

  res.json(favorites);
});


// Ajouter un favori
app.post("/api/favorites/:productId", auth, (req, res) => {
  const product = db.prepare(`
    SELECT id
    FROM products
    WHERE id = ?
  `).get(req.params.productId);

  if (!product) {
    return res.status(404).json({
      error: "Produit introuvable"
    });
  }

  try {
    db.prepare(`
      INSERT INTO favorites (
        user_id,
        product_id
      )
      VALUES (?, ?)
    `).run(
      req.user.id,
      product.id
    );

    res.status(201).json({
      message: "Produit ajouté aux favoris"
    });

  } catch {
    res.status(409).json({
      error: "Produit déjà dans les favoris"
    });
  }
});


// Supprimer un favori
app.delete("/api/favorites/:productId", auth, (req, res) => {
  const result = db.prepare(`
    DELETE FROM favorites
    WHERE user_id = ?
      AND product_id = ?
  `).run(
    req.user.id,
    req.params.productId
  );

  if (result.changes === 0) {
    return res.status(404).json({
      error: "Ce produit n'est pas dans vos favoris"
    });
  }

  res.json({
    message: "Produit retiré des favoris"
  });
});


// Vérifier si un produit est favori
app.get("/api/favorites/:productId", auth, (req, res) => {
  const favorite = db.prepare(`
    SELECT 1
    FROM favorites
    WHERE user_id = ?
      AND product_id = ?
  `).get(
    req.user.id,
    req.params.productId
  );

  res.json({
    favorite: !!favorite
  });
});


// ============================================================
// SERVER
// ============================================================

app.listen(PORT, () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});