import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { conectarDB } from './config/db';
import authRoutes from './routes/auth.routes';
import portafolioRoutes from './routes/portafolio.routes';
import activoRoutes from './routes/activo.routes';
import rankingRoutes from './routes/ranking.routes';
import catalogoRoutes from './routes/catalogo.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mensaje: 'API Invertiva funcionando' });
});

app.use(async (_req: Request, _res: Response, next: NextFunction) => {
  await conectarDB();
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/portafolios', portafolioRoutes);
app.use('/api/activos', activoRoutes);
app.use('/api/ranking', rankingRoutes);
app.use('/api/catalogo', catalogoRoutes);


app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('❌', err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;

conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
});
