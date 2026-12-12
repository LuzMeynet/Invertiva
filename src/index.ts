import 'dotenv/config';            // carga las variables del .env
import express from 'express';
import cors from 'cors';
import { conectarDB } from './config/db';

const app = express();

app.use(cors());                   // permite llamadas desde el frontend
app.use(express.json());           // permite recibir JSON en el body

// Ruta de prueba
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mensaje: 'API Invertiva funcionando' });
});

const PORT = process.env.PORT || 3000;

conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor en http://localhost:${PORT}`);
  });
});
