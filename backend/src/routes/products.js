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
 *     tags: [Products]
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
  const product = products.find(p => p.id === Number(req.params.id));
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
 *     responses:
 *       200: { description: Produit modifié }
 *       404: { description: Produit introuvable }
 */
router.put('/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Produit introuvable' });
  Object.assign(product, req.body);
  res.json(product);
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
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Produit introuvable' });
  products.splice(index, 1);
  res.status(204).send();
});

module.exports = router;