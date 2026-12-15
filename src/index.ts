import 'dotenv/config';            
import express from 'express';
import cors from 'cors';
import { conectarDB } from './config/db';
import authRoutes from './routes/auth.routes';

const app = express();

app.use(cors());                   
app.use(express.json());           
app.use('/api/auth', authRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mensaje: 'API Invertiva funcionando' });
});

const PORT = process.env.PORT || 3000;

conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
});
