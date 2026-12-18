import Joi from 'joi';

const idMongo = Joi.string().hex().length(24).messages({
  'string.hex': 'El portafolio no es válido',
  'string.length': 'El portafolio no es válido',
});

const campos = {
  ticker: Joi.string().trim().uppercase().max(10).pattern(/^[A-Z0-9.]+$/).messages({
    'string.empty': 'El ticker es obligatorio',
    'string.max': 'El ticker no puede superar 10 caracteres',
    'string.pattern.base': 'El ticker solo admite letras, números y punto',
    'any.required': 'El ticker es obligatorio',
  }),
  nombre: Joi.string().trim().max(80).messages({
    'string.empty': 'El nombre es obligatorio',
    'string.max': 'El nombre no puede superar 80 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  tipo: Joi.string().valid('ACCION', 'CEDEAR', 'BONO').messages({
    'any.only': 'El tipo debe ser ACCION, CEDEAR o BONO',
    'any.required': 'El tipo es obligatorio',
  }),
  cantidad: Joi.number().positive().messages({
    'number.base': 'La cantidad debe ser un número',
    'number.positive': 'La cantidad debe ser mayor a 0',
    'any.required': 'La cantidad es obligatoria',
  }),
  precioCompra: Joi.number().min(0).messages({
    'number.base': 'El precio de compra debe ser un número',
    'number.min': 'El precio de compra no puede ser negativo',
    'any.required': 'El precio de compra es obligatorio',
  }),
  precioActual: Joi.number().min(0).messages({
    'number.base': 'El precio actual debe ser un número',
    'number.min': 'El precio actual no puede ser negativo',
  }),
};

export const crearActivoSchema = Joi.object({
  ticker: campos.ticker.required(),
  nombre: campos.nombre.required(),
  tipo: campos.tipo.required(),
  cantidad: campos.cantidad.required(),
  precioCompra: campos.precioCompra.required(),
  precioActual: campos.precioActual,       
  portafolio: idMongo.allow(null),         
});

export const actualizarActivoSchema = Joi.object(campos)
  .min(1)
  .messages({ 'object.min': 'Debe enviar al menos un campo para modificar' });


export const moverActivoSchema = Joi.object({
  portafolio: idMongo.allow(null).required().messages({
    'any.required': 'Debe indicar el portafolio (o null para quitarlo)',
  }),
});