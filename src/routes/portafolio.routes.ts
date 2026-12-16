import { Router } from 'express';
import {
  listarPortafolios,
  obtenerPortafolio,
  crearPortafolio,
  actualizarPortafolio,
  eliminarPortafolio,
} from '../controllers/portafolio.controller';
import { verificarToken } from '../middlewares/auth';
import { validarBody, validarId } from '../middlewares/validar';
import {
  crearPortafolioSchema,
  actualizarPortafolioSchema,
} from '../validations/portafolio.validation';

const router = Router();

router.use(verificarToken); 

router.get('/', listarPortafolios);
router.get('/:id', validarId, obtenerPortafolio);
router.post('/', validarBody(crearPortafolioSchema), crearPortafolio);
router.put('/:id', validarId, validarBody(actualizarPortafolioSchema), actualizarPortafolio);
router.delete('/:id', validarId, eliminarPortafolio);

export default router;