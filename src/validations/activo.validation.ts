import Joi from 'joi';
import { TICKERS } from '../data/catalogo';

const idMongo = Joi.string().hex().length(24).messages({
  'string.hex': 'El portafolio no es válido',
  'string.length': 'El portafolio no es válido',
});

const ticker = Joi.string().trim().uppercase().valid(...TICKERS).messages({
  'any.only': 'El ticker no pertenece al catálogo de activos',
  'string.empty': 'El ticker es obligatorio',
  'any.required': 'El ticker es obligatorio',
});

const cantidad = Joi.number().positive().messages({
  'number.base': 'La cantidad debe ser un número',
  'number.positive': 'La cantidad debe ser mayor a 0',
  'any.required': 'La cantidad es obligatoria',
});

const precioCompra = Joi.number().positive().messages({
  'number.base': 'El precio de compra debe ser un número',
  'number.positive': 'El precio de compra debe ser mayor a 0',
  'any.required': 'El precio de compra es obligatorio',
});

const precioActual = Joi.number().positive().messages({
  'number.base': 'El precio actual debe ser un número',
  'number.positive': 'El precio actual debe ser mayor a 0',
  'any.required': 'El precio actual es obligatorio',
});

export const crearActivoSchema = Joi.object({
  ticker: ticker.required(),
  cantidad: cantidad.required(),
  precioCompra: precioCompra.required(),
  precioActual: precioActual.required(),
  portafolio: idMongo.allow(null),
});

export const actualizarActivoSchema = Joi.object({ cantidad, precioCompra, precioActual })
  .min(1)
  .messages({ 'object.min': 'Debe enviar al menos un campo para modificar' });

export const moverActivoSchema = Joi.object({
  portafolio: idMongo.allow(null).required().messages({
    'any.required': 'Debe indicar el portafolio (o null para quitarlo)',
  }),
});