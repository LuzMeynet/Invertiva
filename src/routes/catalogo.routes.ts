import { Router } from 'express';
import { verificarToken } from '../middlewares/auth';
import { CATALOGO } from '../data/catalogo';

const router = Router();

router.get('/', verificarToken, (_req, res) => {
  res.json(CATALOGO);
});

export default router;