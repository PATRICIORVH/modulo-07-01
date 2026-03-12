const http = require('http');
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

const host = '127.0.0.1';
const port = process.env.PORT || 3000;

const poolConfig = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE
});

const poolString = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function initFinanzas() {
  await poolConfig.query(`
    CREATE TABLE IF NOT EXISTS finanzas_personales (
      id SERIAL PRIMARY KEY,
      categoria VARCHAR(50) NOT NULL,
      descripcion VARCHAR(100) NOT NULL,
      monto NUMERIC(10,2) NOT NULL,
      tipo VARCHAR(20) NOT NULL
    )
  `);

  const result = await poolConfig.query('SELECT COUNT(*) AS total FROM finanzas_personales');

  if (Number(result.rows[0].total) === 0) {
    await poolConfig.query(`
      INSERT INTO finanzas_personales (categoria, descripcion, monto, tipo)
      VALUES
      ('Sueldo', 'Pago mensual', 950000, 'ingreso'),
      ('Arriendo', 'Departamento', 320000, 'gasto'),
      ('Comida', 'Supermercado', 85000, 'gasto'),
      ('Freelance', 'Proyecto web', 180000, 'ingreso')
    `);
  }
}

async function initClientes() {
  await poolString.query(`
    CREATE TABLE IF NOT EXISTS clientes (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(80) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      ciudad VARCHAR(80) NOT NULL
    )
  `);

  const result = await poolString.query('SELECT COUNT(*) AS total FROM clientes');

  if (Number(result.rows[0].total) === 0) {
    await poolString.query(`
      INSERT INTO clientes (nombre, email, ciudad)
      VALUES
      ('Ana Torres', 'ana@email.com', 'Santiago'),
      ('Luis Rojas', 'luis@email.com', 'Valparaiso'),
      ('Camila Soto', 'camila@email.com', 'Concepcion'),
      ('Diego Perez', 'diego@email.com', 'La Serena')
    `);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Método no permitido' }));
    }

    if (req.url === '/finanzas') {
      const { rows } = await poolConfig.query(
        'SELECT * FROM finanzas_personales'
      );

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(rows));
    }

    if (req.url === '/clientes') {
      const { rows } = await poolString.query(
        'SELECT * FROM clientes ORDER BY id'
      );

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(rows));
    }

        if (req.url === '/' || req.url === '/index.html') {
      const filePath = path.join(__dirname, 'public', 'index.html');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(content);
    }

    if (req.url === '/finanzas.html') {
      const filePath = path.join(__dirname, 'public', 'finanzas.html');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(content);
    }

    if (req.url === '/clientes.html') {
      const filePath = path.join(__dirname, 'public', 'clientes.html');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(content);
    }

    if (req.url === '/css/style.css') {
      const filePath = path.join(__dirname, 'public', 'css', 'style.css');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
      return res.end(content);
    }

    if (req.url === '/js/finanzas.js') {
      const filePath = path.join(__dirname, 'public', 'js', 'finanzas.js');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      return res.end(content);
    }

    if (req.url === '/js/clientes.js') {
      const filePath = path.join(__dirname, 'public', 'js', 'clientes.js');
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      return res.end(content);
    }

    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Error interno del servidor', detalle: error.message }));
  }
});

async function startServer() {
  try {
    await initFinanzas();
    await initClientes();

    server.listen(port, host, () => {
      console.log(`Servidor corriendo en http://${host}:${port}`);
    });
  } catch (error) {
    console.error('Error al iniciar la aplicación:', error.message);
  }
}

startServer();
