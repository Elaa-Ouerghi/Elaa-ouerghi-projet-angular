const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const productsRouter = require('./routes/products');
const artisansRouter = require('./routes/artisans');

const app = express();
app.use(cors());           // autorise Angular à appeler l'API
app.use(express.json());   // lit le JSON des requêtes
app.use('/api/artisans', artisansRouter);

app.use('/api/products', productsRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));