import { Schema, model } from 'mongoose';

const usuarioSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,          // no puede haber dos usuarios con el mismo email
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: [true, 'La contraseña es obligatoria'] },
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    fechaAlta: { type: Date, default: Date.now },
    fechaBloqueo: { type: Date, default: null },
    fechaBaja: { type: Date, default: null },
  },
  { versionKey: false }      // evita el campo "__v" que agrega Mongoose
);

export const UsuarioModel = model('Usuario', usuarioSchema, 'usuarios');