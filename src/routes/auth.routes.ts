import { Router } from 'express';
import { login, perfil } from '../controllers/auth.controller';
import { validarBody } from '../middlewares/validar';
import { verificarToken } from '../middlewares/auth';
import { loginSchema } from '../validations/auth.validation';

const router = Router();

router.post('/login', validarBody(loginSchema), login); 
router.get('/perfil', verificarToken, perfil);          

export default router;