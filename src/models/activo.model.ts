import { Schema, model } from 'mongoose';

export const TIPOS_ACTIVO = ['ACCION', 'CEDEAR', 'BONO'] as const;
export const ESTADOS_ACTIVO = ['ACTIVO', 'VENDIDO'] as const;

const activoSchema = new Schema(
  {
    ticker: {
      type: String,
      required: [true, 'El ticker es obligatorio'],
      uppercase: true,       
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
  {
    versionKey: false,
    toJSON: { virtuals: true }, 
    id: false,                  
  }
);

const redondear = (n: number) => Math.round(n * 100) / 100;

activoSchema.virtual('inversion').get(function () {
  return redondear(this.cantidad * this.precioCompra);
});

activoSchema.virtual('valorActual').get(function () {
  return redondear(this.cantidad * this.precioActual);
});

activoSchema.virtual('resultado').get(function () {
  return redondear(this.cantidad * (this.precioActual - this.precioCompra));
});

activoSchema.virtual('resultadoPorcentaje').get(function () {
  if (this.precioCompra === 0) return 0;
  return redondear(((this.precioActual - this.precioCompra) / this.precioCompra) * 100);
});

activoSchema.virtual('diasTenencia').get(function () {
  const desde = this.fechaAlta ?? new Date();
  const hasta = this.fechaVenta ?? new Date();
  return Math.floor((hasta.getTime() - desde.getTime()) / 86_400_000);
});

export const ActivoModel = model('Activo', activoSchema, 'activos');