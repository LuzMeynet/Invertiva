import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { conectarDB } from './config/db';
import { UsuarioModel } from './models/usuario.model';
import { PortafolioModel } from './models/portafolio.model';
import { ActivoModel } from './models/activo.model';

async function seed() {
  await conectarDB();

  const email = process.env.SEED_EMAIL;
  const password = process.env.SEED_PASSWORD;
  if (!email || !password) {
    throw new Error('Faltan SEED_EMAIL o SEED_PASSWORD en el .env');
  }

  // ⚠️ Borra todo y vuelve a cargar: usar solo en desarrollo
  await Promise.all([
    UsuarioModel.deleteMany({}),
    PortafolioModel.deleteMany({}),
    ActivoModel.deleteMany({}),
  ]);

  const usuario = await UsuarioModel.create({
    email,
    password: await bcrypt.hash(password, 10),
    nombre: 'Luz Meynet',
  });

  const [largoPlazo, dividendos] = await PortafolioModel.create([
    { nombre: 'Largo plazo', montoObjetivo: 5000000, usuario: usuario._id },
    { nombre: 'Dividendos', montoObjetivo: 2000000, usuario: usuario._id },
  ]);
  // Precios de ejemplo (ficticios)
  await ActivoModel.insertMany([
    { ticker: 'GGAL', nombre: 'Grupo Financiero Galicia', tipo: 'ACCION', cantidad: 100, precioCompra: 4800, precioActual: 5600, portafolio: largoPlazo._id, usuario: usuario._id },
    { ticker: 'YPFD', nombre: 'YPF', tipo: 'ACCION', cantidad: 50, precioCompra: 38000, precioActual: 41500, portafolio: largoPlazo._id, usuario: usuario._id },
    { ticker: 'AAPL', nombre: 'Apple (CEDEAR)', tipo: 'CEDEAR', cantidad: 30, precioCompra: 15000, precioActual: 14200, portafolio: dividendos._id, usuario: usuario._id },
    { ticker: 'MELI', nombre: 'MercadoLibre (CEDEAR)', tipo: 'CEDEAR', cantidad: 10, precioCompra: 21000, precioActual: 23400, portafolio: null, usuario: usuario._id },
    { ticker: 'AL30', nombre: 'Bono Argentina 2030', tipo: 'BONO', cantidad: 1000, precioCompra: 650, precioActual: 690, portafolio: null, usuario: usuario._id },
    { ticker: 'PAMP', nombre: 'Pampa Energía', tipo: 'ACCION', cantidad: 40, precioCompra: 3100, precioActual: 3500, portafolio: dividendos._id, usuario: usuario._id, estado: 'VENDIDO', fechaVenta: new Date() },
  ]);

  console.log('🌱 Datos de prueba cargados');
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('❌ Error en el seed:', error);
  process.exit(1);
});