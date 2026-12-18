import mongoose from 'mongoose';

let conexion: Promise<typeof mongoose> | null = null;

export function conectarDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Falta MONGODB_URI en las variables de entorno');
  }

  if (!conexion) {
    conexion = mongoose
      .connect(uri)
      .then((m) => {
        console.log('Conectado, base:', m.connection.name);
        return m;
      })
      .catch((error) => {
        conexion = null; 
        throw error;
      });
  }

  return conexion;
}
