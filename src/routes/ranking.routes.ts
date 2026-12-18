import { Router } from 'express';
import { obtenerRanking } from '../controllers/ranking.controller';

const router = Router();

router.get('/', obtenerRanking); 

export default router;