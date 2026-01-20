require('dotenv').config();

// Import modules
const bodyParser = require('body-parser');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// Import data
const swaggerOptions = require('./swagger-options.json');

const express = require('express');

// Initialize Express app
const app = express();
const port = process.env.PORT || 8000;

// Middleware
app
    .use(bodyParser.json({ limit: '50mb' }))
    .use(cors())

// Routes
app
    .use('/api/v1/games', require('./api/v1/games'))
    .use('/api/v1/users', require('./api/v1/users'));

// Swagger setup
const swaggerSpecs = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// 404 handler
app.use((_, res) => res.status(404).json({ message: 'Not Found' }));

// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});