import Joi from 'joi';

const nombre = Joi.string().trim().max(50).messages({
  'string.base': 'El nombre debe ser un texto',
  'string.empty': 'El nombre es obligatorio',
  'string.max': 'El nombre no puede superar 50 caracteres',
  'any.required': 'El nombre es obligatorio',
});

const montoObjetivo = Joi.number().min(0).messages({
  'number.base': 'El monto objetivo debe ser un número',
  'number.min': 'El monto objetivo no puede ser negativo',
  'any.required': 'El monto objetivo es obligatorio',
});

// Al crear, los dos campos son obligatorios
export const crearPortafolioSchema = Joi.object({
  nombre: nombre.required(),
  montoObjetivo: montoObjetivo.required(),
});

// Al modificar, podés mandar uno o los dos, pero al menos uno
export const actualizarPortafolioSchema = Joi.object({ nombre, montoObjetivo })
  .min(1)
  .messages({ 'object.min': 'Debe enviar al menos un campo para modificar' });