import mongoose from 'mongoose';

export async function conectarDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Falta MONGODB_URI en el archivo .env');
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ Conectado a MongoDB, base:', mongoose.connection.name);
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    process.exit(1); // si no hay base, no tiene sentido levantar la API
  }
}
