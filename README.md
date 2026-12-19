# Invertiva · Backend

API REST para gestionar **carteras de inversión VIP**: usuarios, portafolios con objetivos de ahorro y activos (acciones, CEDEARs y bonos) con seguimiento de ganancia o pérdida. Incluye un ranking público de los activos más elegidos.

Trabajo final de **Metodologías y Desarrollo Web** – Universidad Abierta Interamericana (UAI).

## 🔗 Enlaces

| | URL |
|---|---|
| API publicada | https://invertiva-backend.vercel.app |
| Aplicación (frontend) | https://invertiva-frontend.vercel.app |
| Repositorio frontend | https://github.com/[USUARIO]/invertiva-frontend |

## 🛠️ Tecnologías

- **Node.js** con **TypeScript**
- **Express**: API REST
- **MongoDB Atlas** + **Mongoose**: base de datos en la nube y modelos
- **Joi**: validación de los datos de entrada
- **JWT** (jsonwebtoken): autenticación
- **bcryptjs**: encriptación de contraseñas
- Deploy en **Vercel**

## 📁 Estructura del proyecto

```
src/
├── config/
│   └── db.ts                 # Conexión a MongoDB (reutilizable entre pedidos)
├── controllers/              # Lógica de cada endpoint
│   ├── auth.controller.ts
│   ├── portafolio.controller.ts
│   ├── activo.controller.ts
│   └── ranking.controller.ts
├── data/
│   └── catalogo.ts           # Catálogo de activos permitidos
├── middlewares/
│   ├── auth.ts               # Verificación del token JWT
│   └── validar.ts            # Validación de body (Joi) y de ids
├── models/                   # Esquemas de Mongoose
│   ├── usuario.model.ts
│   ├── portafolio.model.ts
│   └── activo.model.ts
├── routes/                   # Definición de rutas
│   ├── auth.routes.ts
│   ├── portafolio.routes.ts
│   ├── activo.routes.ts
│   ├── ranking.routes.ts
│   └── catalogo.routes.ts
├── validations/              # Esquemas Joi
│   ├── auth.validation.ts
│   ├── portafolio.validation.ts
│   └── activo.validation.ts
├── index.ts                  # Configuración de Express y registro de rutas
└── seed.ts                   # Carga de datos de prueba
```

## 🔌 Endpoints

### Públicos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado de la API |
| POST | `/api/auth/login` | Inicio de sesión. Devuelve un token JWT |
| GET | `/api/ranking` | Top 10 de activos más elegidos (excluye los vendidos) |

### Privados (requieren `Authorization: Bearer <token>`)

**Autenticación**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/auth/perfil` | Datos del usuario logueado |

**Portafolios**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/portafolios` | Lista mis portafolios |
| GET | `/api/portafolios/:id` | Obtiene un portafolio |
| POST | `/api/portafolios` | Crea un portafolio |
| PUT | `/api/portafolios/:id` | Modifica nombre y/o monto objetivo |
| DELETE | `/api/portafolios/:id` | Elimina el portafolio (**baja física**). Sus activos pasan a "sin portafolio" |

**Activos**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/activos` | Lista mis activos. Filtros: `?estado=ACTIVO\|VENDIDO`, `?portafolio=sin\|<id>` |
| GET | `/api/activos/:id` | Obtiene un activo |
| POST | `/api/activos` | Alta de un activo del catálogo, con o sin portafolio |
| PUT | `/api/activos/:id` | Modifica cantidad y precios |
| PATCH | `/api/activos/:id/portafolio` | Mueve el activo a otro portafolio, o lo quita (`null`) |
| PATCH | `/api/activos/:id/vender` | Vende el activo (**baja lógica**) |
| DELETE | `/api/activos/:id` | Elimina el activo (**baja física**, solo si está vendido) |

**Catálogo**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/catalogo` | Lista de activos permitidos |

## 📋 Reglas de negocio

- Cada usuario solo puede ver y modificar **sus propios** portafolios y activos.
- No puede haber dos portafolios con el mismo nombre para un mismo usuario.
- Solo se pueden dar de alta activos que existan en el **catálogo**. El nombre y el tipo se completan automáticamente.
- En la edición de un activo solo se pueden modificar la **cantidad**, el **precio de compra** y el **precio actual**.
- Cantidad y precios deben ser **mayores a 0**.
- Un activo vendido no se puede modificar, mover ni volver a vender.
- Un activo solo se puede eliminar si **ya fue vendido**.
- Cada activo devuelve campos calculados: inversión, valor actual, resultado, variación % y días de tenencia.

## 🚀 Cómo correrlo en local

**Requisitos:** Node.js (versión LTS) y una base de datos en MongoDB Atlas.

```bash
# 1. Clonar el repositorio
git clone https://github.com/LuzMeynet/Invertiva.git
cd Invertiva

# 2. Instalar dependencias
npm install

# 3. Crear el archivo .env (ver .env.example)

# 4. Cargar datos de prueba (opcional)
npm run seed

# 5. Levantar el servidor
npm run dev
```

La API queda disponible en `http://localhost:3000`.

## ⚙️ Variables de entorno

Ver `.env.example`.

| Variable | Descripción |
|---|---|
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas |
| `JWT_SECRET` | Clave para firmar los tokens |
| `PORT` | Puerto local (por defecto 3000) |
| `SEED_EMAIL` / `SEED_PASSWORD` | Usuario que crea el script de datos de prueba |

## 📦 Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Compila TypeScript a `dist/` |
| `npm start` | Ejecuta la versión compilada |
| `npm run seed` | Borra y carga datos de prueba |

## 👥 Autores

- **Luz Meynet** – [@LuzMeynet](https://github.com/LuzMeynet)
- **Leandro Romero** – [@leandroromero1](https://github.com/leandroromero1)