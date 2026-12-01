const express = require('express');
const router = express.Router();

// Données temporaires en mémoire
let artisans = [
  { id: 1, name: 'Atelier Nabeul', city: 'Nabeul', bio: 'Poterie traditionnelle' },
];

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
router.get('/', (req, res) => res.json(artisans));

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
  const artisan = { id: artisans.length + 1, name, city, bio };
  artisans.push(artisan);
  res.status(201).json(artisan);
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
  const artisan = artisans.find(a => a.id === Number(req.params.id));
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
  const artisan = artisans.find(a => a.id === Number(req.params.id));
  if (!artisan) return res.status(404).json({ message: 'Artisan introuvable' });
  Object.assign(artisan, req.body);
  res.json(artisan);
});

/**
 * @openapi
 * /api/artisans/{id}:
 *   delete:
 *     tags: [Artisans]
 *     summary: Supprime un artisan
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
  const index = artisans.findIndex(a => a.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Artisan introuvable' });
  artisans.splice(index, 1);
  res.status(204).send();
});

module.exports = router;