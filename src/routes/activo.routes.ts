import { Router } from 'express';
import {
  listarActivos,
  obtenerActivo,
  crearActivo,
  actualizarActivo,
  moverActivo,
  venderActivo,
  eliminarActivo,
} from '../controllers/activo.controller';
import { verificarToken } from '../middlewares/auth';
import { validarBody, validarId } from '../middlewares/validar';
import {
  crearActivoSchema,
  actualizarActivoSchema,
  moverActivoSchema,
} from '../validations/activo.validation';

const router = Router();

router.use(verificarToken); 

router.get('/', listarActivos);
router.get('/:id', validarId, obtenerActivo);
router.post('/', validarBody(crearActivoSchema), crearActivo);
router.put('/:id', validarId, validarBody(actualizarActivoSchema), actualizarActivo);
router.patch('/:id/portafolio', validarId, validarBody(moverActivoSchema), moverActivo);
router.patch('/:id/vender', validarId, venderActivo);
router.delete('/:id', validarId, eliminarActivo);

export default router;