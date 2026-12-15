import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export function verificarToken(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ mensaje: 'Token no enviado' });
    return;
  }

  const token = header.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
    res.locals.usuarioId = payload.id;
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido o vencido' });
  }
}