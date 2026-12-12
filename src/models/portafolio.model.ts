import { Schema, model } from 'mongoose';

const portafolioSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
      maxlength: [50, 'El nombre no puede superar 50 caracteres'],
    },
    montoObjetivo: {
      type: Number,
      required: [true, 'El monto objetivo es obligatorio'],
      min: [0, 'El monto objetivo no puede ser negativo'],
    },
    usuario: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    fechaAlta: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export const PortafolioModel = model('Portafolio', portafolioSchema, 'portafolios');