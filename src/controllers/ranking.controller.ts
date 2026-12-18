import { Request, Response } from 'express';
import { ActivoModel } from '../models/activo.model';

export async function obtenerRanking(_req: Request, res: Response): Promise<void> {
  const ranking = await ActivoModel.aggregate([
    { $match: { estado: 'ACTIVO' } },

    {
      $group: {
        _id: '$ticker',
        nombre: { $first: '$nombre' },
        tipo: { $first: '$tipo' },
        totalInvertido: { $sum: { $multiply: ['$cantidad', '$precioCompra'] } },
        valorActual: { $sum: { $multiply: ['$cantidad', '$precioActual'] } },
        inversores: { $addToSet: '$usuario' }, 
      },
    },

    {
      $project: {
        _id: 0,
        ticker: '$_id',
        nombre: 1,
        tipo: 1,
        totalInvertido: { $round: ['$totalInvertido', 2] },
        valorActual: { $round: ['$valorActual', 2] },
        cantidadInversores: { $size: '$inversores' },
        variacionPorcentaje: {
          $cond: [
            { $eq: ['$totalInvertido', 0] },
            0,
            {
              $round: [
                {
                  $multiply: [
                    { $divide: [{ $subtract: ['$valorActual', '$totalInvertido'] }, '$totalInvertido'] },
                    100,
                  ],
                },
                2,
              ],
            },
          ],
        },
      },
    },

    { $sort: { valorActual: -1 } },
    { $limit: 10 },
  ]);

  res.json(ranking);
}