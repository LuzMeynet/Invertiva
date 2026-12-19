import { Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { ActivoModel } from '../models/activo.model';
import { PortafolioModel } from '../models/portafolio.model';
import { buscarEnCatalogo } from '../data/catalogo';

async function buscarActivoPropio(req: Request, res: Response) {
  const activo = await ActivoModel.findOne({
    _id: req.params.id,
    usuario: res.locals.usuarioId,
  });
  if (!activo) {
    res.status(404).json({ mensaje: 'Activo no encontrado' });
  }
  return activo;
}

function portafolioEsMio(portafolioId: string, usuario: string) {
  return PortafolioModel.exists({ _id: portafolioId, usuario });
}

export async function listarActivos(req: Request, res: Response): Promise<void> {
  const filtro: Record<string, unknown> = { usuario: res.locals.usuarioId };
  const { estado, portafolio } = req.query;

  if (estado === 'ACTIVO' || estado === 'VENDIDO') filtro.estado = estado;

  if (portafolio === 'sin') filtro.portafolio = null;
  else if (typeof portafolio === 'string' && isValidObjectId(portafolio)) filtro.portafolio = portafolio;

  const activos = await ActivoModel.find(filtro).sort({ fechaAlta: -1 });
  res.json(activos);
}

export async function obtenerActivo(req: Request, res: Response): Promise<void> {
  const activo = await buscarActivoPropio(req, res);
  if (!activo) return;
  res.json(activo);
}
export async function crearActivo(req: Request, res: Response): Promise<void> {
  const usuario = res.locals.usuarioId;
  const { portafolio, ...datos } = req.body;

  if (portafolio && !(await portafolioEsMio(portafolio, usuario))) {
    res.status(404).json({ mensaje: 'El portafolio indicado no existe' });
    return;
  }

  const item = buscarEnCatalogo(datos.ticker)!;

  const activo = await ActivoModel.create({
    ...datos,
    nombre: item.nombre,
    tipo: item.tipo,
    portafolio: portafolio ?? null,
    usuario,
  });

  res.status(201).json(activo);
}

export async function actualizarActivo(req: Request, res: Response): Promise<void> {
  const activo = await buscarActivoPropio(req, res);
  if (!activo) return;

  if (activo.estado === 'VENDIDO') {
    res.status(409).json({ mensaje: 'No se puede modificar un activo vendido' });
    return;
  }

  activo.set(req.body);
  await activo.save();
  res.json(activo);
}

export async function moverActivo(req: Request, res: Response): Promise<void> {
  const activo = await buscarActivoPropio(req, res);
  if (!activo) return;

  if (activo.estado === 'VENDIDO') {
    res.status(409).json({ mensaje: 'No se puede mover un activo vendido' });
    return;
  }

  const { portafolio } = req.body;

  if (portafolio !== null && !(await portafolioEsMio(portafolio, res.locals.usuarioId))) {
    res.status(404).json({ mensaje: 'El portafolio indicado no existe' });
    return;
  }

  activo.set('portafolio', portafolio);
  await activo.save();
  res.json(activo);
}

export async function venderActivo(req: Request, res: Response): Promise<void> {
  const activo = await buscarActivoPropio(req, res);
  if (!activo) return;

  if (activo.estado === 'VENDIDO') {
    res.status(409).json({ mensaje: 'El activo ya fue vendido' });
    return;
  }

  activo.set({ estado: 'VENDIDO', fechaVenta: new Date() });
  await activo.save();
  res.json(activo);
}

export async function eliminarActivo(req: Request, res: Response): Promise<void> {
  const activo = await buscarActivoPropio(req, res);
  if (!activo) return;

  if (activo.estado !== 'VENDIDO') {
    res.status(409).json({ mensaje: 'Primero debe vender el activo para poder eliminarlo' });
    return;
  }

  await activo.deleteOne();
  res.json({ mensaje: 'Activo eliminado' });
}