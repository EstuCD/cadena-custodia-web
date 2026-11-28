const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de documentación OpenAPI / Swagger
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API REST - Cadena de Custodia Digital',
      version: '1.0.0',
      description: 'Gestión íntegra de evidencias digitales y hashes SHA-256'
    },
    servers: [{ url: '/api/v1' }]
  },
  apis: ['./server.js']
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Redirigir la raíz directamente a la documentación Swagger
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Repositorio en memoria para demostración funcional
let evidencias = [
  {
    id: 'EV-2026-001',
    caso: 'RAD-2026-884',
    descripcion: 'Imagen forense disco NVMe 512GB (Formato E01)',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    custodioActual: 'Fredy David Lara Torres',
    estado: 'Verificada'
  }
];

/**
 * @swagger
 * /evidencias:
 *   get:
 *     summary: Lista todas las evidencias registradas bajo cadena de custodia
 *     responses:
 *       200:
 *         description: Listado JSON de evidencias digitales
 */
app.get('/api/v1/evidencias', (req, res) => {
  res.status(200).json(evidencias);
});

/**
 * @swagger
 * /evidencias:
 *   post:
 *     summary: Registra una nueva evidencia digital con su hash SHA-256
 *     responses:
 *       201:
 *         description: Evidencia registrada correctamente
 */
app.post('/api/v1/evidencias', (req, res) => {
  const { caso, descripcion, sha256, custodioActual } = req.body;
  if (!caso || !descripcion || !sha256) {
    return res.status(400).json({ error: 'Campos obligatorios incompletos.' });
  }
  const nuevaEvidencia = {
    id: `EV-2026-00${evidencias.length + 1}`,
    caso,
    descripcion,
    sha256,
    custodioActual: custodioActual || 'Analista Forense',
    estado: 'En Custodia'
  };
  evidencias = [nuevaEvidencia, ...evidencias];
  res.status(201).json(nuevaEvidencia);
});

app.listen(4000, () => {
  console.log('Servidor Back-end activo en http://localhost:4000');
  console.log('Documentación Swagger en http://localhost:4000/api-docs');
});
