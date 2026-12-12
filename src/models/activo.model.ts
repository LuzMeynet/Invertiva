import { Schema, model } from 'mongoose';

export const TIPOS_ACTIVO = ['ACCION', 'CEDEAR', 'BONO'] as const;
export const ESTADOS_ACTIVO = ['ACTIVO', 'VENDIDO'] as const;

const activoSchema = new Schema(
  {
    ticker: {
      type: String,
      required: [true, 'El ticker es obligatorio'],
      uppercase: true,       // "ggal" se guarda como "GGAL"
      trim: true,
    },
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    tipo: { type: String, enum: TIPOS_ACTIVO, required: true },
    cantidad: { type: Number, required: true, min: [0.01, 'La cantidad debe ser mayor a 0'] },
    precioCompra: { type: Number, required: true, min: [0, 'El precio no puede ser negativo'] },
    precioActual: { type: Number, required: true, min: [0, 'El precio no puede ser negativo'] },
    portafolio: { type: Schema.Types.ObjectId, ref: 'Portafolio', default: null }, // null = "suelto"
    usuario: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    estado: { type: String, enum: ESTADOS_ACTIVO, default: 'ACTIVO' },
    fechaAlta: { type: Date, default: Date.now },
    fechaVenta: { type: Date, default: null },
  },
  { versionKey: false }
);

export const ActivoModel = model('Activo', activoSchema, 'activos');