import { Request, Response } from 'express';
import { PortafolioModel } from '../models/portafolio.model';
import { ActivoModel } from '../models/activo.model';

// GET /api/portafolios
export async function listarPortafolios(_req: Request, res: Response): Promise<void> {
  const portafolios = await PortafolioModel
    .find({ usuario: res.locals.usuarioId })
    .sort({ fechaAlta: 1 });

  res.json(portafolios);
}

// GET /api/portafolios/:id
export async function obtenerPortafolio(req: Request, res: Response): Promise<void> {
  const portafolio = await PortafolioModel.findOne({
    _id: req.params.id,
    usuario: res.locals.usuarioId, // solo si es mío
  });

  if (!portafolio) {
    res.status(404).json({ mensaje: 'Portafolio no encontrado' });
    return;
  }

  res.json(portafolio);
}

// POST /api/portafolios
export async function crearPortafolio(req: Request, res: Response): Promise<void> {
  const { nombre, montoObjetivo } = req.body;
  const usuario = res.locals.usuarioId;

  const existe = await PortafolioModel.exists({ usuario, nombre });
  if (existe) {
    res.status(409).json({ mensaje: `Ya existe un portafolio llamado "${nombre}"` });
    return;
  }

  const portafolio = await PortafolioModel.create({ nombre, montoObjetivo, usuario });
  res.status(201).json(portafolio);
}

// PUT /api/portafolios/:id
export async function actualizarPortafolio(req: Request, res: Response): Promise<void> {
  const usuario = res.locals.usuarioId;

  const portafolio = await PortafolioModel.findOne({ _id: req.params.id, usuario });
  if (!portafolio) {
    res.status(404).json({ mensaje: 'Portafolio no encontrado' });
    return;
  }

  // Si cambia el nombre, que no choque con otro portafolio mío
  if (req.body.nombre) {
    const duplicado = await PortafolioModel.exists({
      usuario,
      nombre: req.body.nombre,
      _id: { $ne: portafolio._id }, // distinto a este mismo
    });
    if (duplicado) {
      res.status(409).json({ mensaje: `Ya existe un portafolio llamado "${req.body.nombre}"` });
      return;
    }
  }

  portafolio.set(req.body); // aplica solo los campos enviados
  await portafolio.save();  // corre las validaciones del modelo

  res.json(portafolio);
}

// DELETE /api/portafolios/:id  →  baja física
export async function eliminarPortafolio(req: Request, res: Response): Promise<void> {
  const portafolio = await PortafolioModel.findOne({
    _id: req.params.id,
    usuario: res.locals.usuarioId,
  });

  if (!portafolio) {
    res.status(404).json({ mensaje: 'Portafolio no encontrado' });
    return;
  }

  // Sus activos pasan a "sin portafolio"
  const { modifiedCount } = await ActivoModel.updateMany(
    { portafolio: portafolio._id },
    { portafolio: null }
  );

  await portafolio.deleteOne();

  res.json({ mensaje: 'Portafolio eliminado', activosLiberados: modifiedCount });
}