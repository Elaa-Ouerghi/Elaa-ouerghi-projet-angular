const swaggerJsdoc = require('swagger-jsdoc');

module.exports = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Creaty API', version: '1.0.0',
            description: "API de la marketplace d'artisanat tunisien" },
  },
  apis: ['./src/routes/*.js'],  // lit les commentaires Swagger des routes
});