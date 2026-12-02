const express = require('express');
const router = express.Router();
const db = require('../db');

/**
 * @openapi
 * /api/artisans:
 *   get:
 *     tags: [Artisans]
 *     summary: Liste tous les artisans
 *     responses:
 *       200:
 *         description: Liste des artisans
 */
router.get('/', (req, res) => {
  res.json(db.prepare('SELECT * FROM artisans').all());
});

/**
 * @openapi
 * /api/artisans:
 *   post:
 *     tags: [Artisans]
 *     summary: Crée un artisan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, city]
 *             properties:
 *               name: { type: string }
 *               city: { type: string }
 *               bio: { type: string }
 *     responses:
 *       201:
 *         description: Artisan créé
 *       400:
 *         description: Données invalides
 */
router.post('/', (req, res) => {
  const { name, city, bio } = req.body;
  if (!name || !city) {
    return res.status(400).json({ message: 'name et city sont requis' });
  }
  const result = db
    .prepare('INSERT INTO artisans (name, city, bio) VALUES (?, ?, ?)')
    .run(name, city, bio ?? null);
  res.status(201).json({ id: result.lastInsertRowid, name, city, bio });
});

/**
 * @openapi
 * /api/artisans/{id}:
 *   get:
 *     tags: [Artisans]
 *     summary: Récupère un artisan par son id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Artisan trouvé }
 *       404: { description: Artisan introuvable }
 */
router.get('/:id', (req, res) => {
  const artisan = db.prepare('SELECT * FROM artisans WHERE id = ?').get(req.params.id);
  if (!artisan) return res.status(404).json({ message: 'Artisan introuvable' });
  res.json(artisan);
});

/**
 * @openapi
 * /api/artisans/{id}:
 *   put:
 *     tags: [Artisans]
 *     summary: Modifie un artisan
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
 *               name: { type: string }
 *               city: { type: string }
 *               bio: { type: string }
 *     responses:
 *       200: { description: Artisan modifié }
 *       404: { description: Artisan introuvable }
 */
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM artisans WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Artisan introuvable' });

  const { name = existing.name, city = existing.city, bio = existing.bio } = req.body;
  db.prepare('UPDATE artisans SET name = ?, city = ?, bio = ? WHERE id = ?')
    .run(name, city, bio, req.params.id);
  res.json({ id: existing.id, name, city, bio });
});

/**
 * @openapi
 * /api/artisans/{id}:
 *   delete:
 *     tags: [Artisans]
 *     summary: Supprime un artisan (et ses produits)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Artisan supprimé }
 *       404: { description: Artisan introuvable }
 */
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM artisans WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ message: 'Artisan introuvable' });
  res.status(204).send();
});

module.exports = router;