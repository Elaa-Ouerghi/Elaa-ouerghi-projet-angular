const express = require('express');
const router = express.Router();
const db = require('../db');

/**
 * @openapi
 * /api/products:
 *   get:
 *     tags: [Products]
 *     summary: Liste tous les produits
 *     responses:
 *       200:
 *         description: Liste des produits
 */
router.get('/', (req, res) => {
  res.json(db.prepare('SELECT * FROM products').all());
});

/**
 * @openapi
 * /api/products:
 *   post:
 *     tags: [Products]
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
 *               imageURL: { type: string }
 *     responses:
 *       201:
 *         description: Produit créé
 *       400:
 *         description: Données invalides
 */
router.post('/', (req, res) => {
  const { title, price, artisanId, imageURL } = req.body;
  if (!title || price == null) {
    return res.status(400).json({ message: 'title et price sont requis' });
  }
  try {
    const result = db
      .prepare('INSERT INTO products (title, price, artisanId, imageURL) VALUES (?, ?, ?, ?)')
      .run(title, price, artisanId ?? null, imageURL || null);
    res.status(201).json({ id: result.lastInsertRowid, title, price, artisanId, imageURL: imageURL || null });
  } catch (err) {
    // artisanId qui n'existe pas dans la table artisans
    res.status(400).json({ message: "Cet artisan n'existe pas" });
  }
});

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Récupère un produit par son id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Produit trouvé }
 *       404: { description: Produit introuvable }
 */
router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!product) return res.status(404).json({ message: 'Produit introuvable' });
  res.json(product);
});

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     tags: [Products]
 *     summary: Modifie un produit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               price: { type: number }
 *               artisanId: { type: integer }
 *               imageURL: { type: string }
 *     responses:
 *       200: { description: Produit modifié }
 *       400: { description: Données invalides }
 *       404: { description: Produit introuvable }
 */
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Produit introuvable' });

  const {
    title = existing.title,
    price = existing.price,
    artisanId = existing.artisanId,
    imageURL = existing.imageURL,
  } = req.body;

  try {
    db.prepare('UPDATE products SET title = ?, price = ?, artisanId = ?, imageURL = ? WHERE id = ?')
      .run(title, price, artisanId, imageURL || null, req.params.id);
    res.json({ id: existing.id, title, price, artisanId, imageURL: imageURL || null });
  } catch (err) {
    res.status(400).json({ message: "Cet artisan n'existe pas" });
  }
});

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     tags: [Products]
 *     summary: Supprime un produit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Produit supprimé }
 *       404: { description: Produit introuvable }
 */
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ message: 'Produit introuvable' });
  res.status(204).send();
});

module.exports = router;