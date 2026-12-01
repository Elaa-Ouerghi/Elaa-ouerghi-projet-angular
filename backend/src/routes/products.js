const express = require('express');
const router = express.Router();

// Données temporaires en mémoire (la vraie base viendra après)
let products = [
  { id: 1, title: 'Vase en poterie de Nabeul', price: 45, artisanId: 1 },
];

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Liste tous les produits
 *     responses:
 *       200:
 *         description: Liste des produits
 */
router.get('/', (req, res) => res.json(products));

/**
 * @openapi
 * /api/products:
 *   post:
 *     summary: Crée un produit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, price]
 *             properties:
 *               title: { type: string }
 *               price: { type: number }
 *               artisanId: { type: integer }
 *     responses:
 *       201:
 *         description: Produit créé
 *       400:
 *         description: Données invalides
 */
router.post('/', (req, res) => {
  const { title, price, artisanId } = req.body;
  if (!title || price == null) {
    return res.status(400).json({ message: 'title et price sont requis' });
  }
  const product = { id: products.length + 1, title, price, artisanId };
  products.push(product);
  res.status(201).json(product);
});

module.exports = router;