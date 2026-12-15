import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UsuarioModel } from '../models/usuario.model';

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  const usuario = await UsuarioModel.findOne({ email: email.toLowerCase() });

  if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
    res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    return;
  }

  if (usuario.fechaBaja) {
    res.status(403).json({ mensaje: 'El usuario fue dado de baja' });
    return;
  }
  if (usuario.fechaBloqueo) {
    res.status(403).json({ mensaje: 'El usuario está bloqueado' });
    return;
  }

  const token = jwt.sign(
    { id: usuario._id.toString() },
    process.env.JWT_SECRET as string,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email },
  });
}

export async function perfil(_req: Request, res: Response): Promise<void> {
  const usuario = await UsuarioModel.findById(res.locals.usuarioId).select('-password');

  if (!usuario) {
    res.status(404).json({ mensaje: 'Usuario no encontrado' });
    return;
  }

  res.json(usuario);
}