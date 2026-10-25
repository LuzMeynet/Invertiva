# 📈 Invertiva

### Plataforma web de inversiones y gestión de portafolios

Invertiva es una plataforma web orientada a la consulta de información sobre acciones y a la gestión de portafolios personales de inversión. Su objetivo es centralizar la visualización de activos y facilitar la administración de las inversiones desde una interfaz accesible, organizada y conectada a una base de datos.

El sistema contará con una sección pública para consultar un ranking de acciones y una sección privada para que los usuarios puedan administrar sus portafolios y los activos asociados a ellos.

El proyecto se desarrolla como una aplicación web cliente-servidor, con frontend y backend separados, comunicación mediante una API REST y persistencia de datos en una base de datos alojada en la nube.

---

## 🎯 Objetivos del proyecto

- 📊 **Consultar información:** visualizar un ranking público de acciones obtenido desde el backend.
- 💼 **Gestionar portafolios:** crear, consultar, modificar y eliminar portafolios personales.
- 📁 **Administrar activos:** incorporar activos a un portafolio, consultar sus datos y gestionar su pertenencia a distintos portafolios.
- 🔄 **Mantener los datos sincronizados:** reflejar en la interfaz pública los cambios realizados sobre los datos gestionados por el sistema.
- 🔐 **Proteger el acceso:** restringir las operaciones privadas a usuarios autenticados.
- ☁️ **Implementar una arquitectura web desplegada:** conectar frontend, backend y base de datos mediante una arquitectura cliente-servidor.

## ✨ Funcionalidades principales

### 🌐 1. Sección pública

La página principal permitirá consultar un ranking de acciones cuyos datos serán obtenidos desde el backend.

- Visualización de los datos disponibles.
- Consulta de información almacenada en la base de datos.
- Actualización de la información presentada cuando se realicen cambios sobre los datos correspondientes.

### 🔑 2. Autenticación de usuarios

El sistema contará con una pantalla de inicio de sesión para acceder a las funcionalidades privadas.

- Ingreso mediante usuario y contraseña.
- Validación de los campos del formulario.
- Manejo de errores durante el inicio de sesión.
- Acceso a las rutas privadas únicamente con una sesión válida.
- Cierre de sesión y redirección a la página pública.

### 💼 3. Gestión de portafolios

Los usuarios autenticados podrán administrar sus portafolios de inversión.

- **Crear:** registrar un nuevo portafolio.
- **Leer:** consultar los portafolios guardados y visualizar sus datos.
- **Actualizar:** modificar la información editable del portafolio.
- **Eliminar:** eliminar un portafolio de la base de datos mediante baja física, previa confirmación de la operación.

### 📈 4. Gestión de activos

El sistema permitirá gestionar los activos asociados a los portafolios.

- Consultar los activos registrados.
- Incorporar activos a un portafolio.
- Mover activos entre portafolios.
- Gestionar la eliminación de activos mediante baja física.
- Confirmar las operaciones de eliminación mediante un cuadro de diálogo que permita cancelar o confirmar la acción.

Las operaciones de venta de activos se contemplan dentro de la idea inicial del proyecto y su implementación se definirá según el alcance final del CRUD.

### 🔄 5. Persistencia y actualización de datos

Las operaciones realizadas desde la interfaz privada se procesarán a través del backend y afectarán directamente los registros correspondientes en la base de datos.

La información que se muestre en la sección pública se obtendrá desde esa misma fuente de datos, de modo que los cambios pertinentes puedan visualizarse sin depender de información estática cargada manualmente en el frontend.

---

## 🏗️ Arquitectura del sistema

Invertiva seguirá una arquitectura cliente-servidor con separación entre la interfaz de usuario, la lógica de negocio y el almacenamiento de datos.

```text
┌──────────────────────────┐
│        FRONTEND          │
│   Interfaz de usuario    │
│                          │
│ Home público             │
│ Login                    │
│ Panel privado            │
└────────────┬─────────────┘
             │
             │ HTTP / API REST
             ▼
┌──────────────────────────┐
│         BACKEND          │
│    Lógica de negocio     │
│                          │
│ Validaciones             │
│ Autenticación            │
│ Operaciones CRUD         │
└────────────┬─────────────┘
             │
             │ Consultas y operaciones
             ▼
┌──────────────────────────┐
│       BASE DE DATOS      │
│                          │
│ Usuarios                 │
│ Portafolios              │
│ Acciones y activos       │
└──────────────────────────┘
```

### Componentes

- **Frontend:** presenta la información y permite interactuar con las funcionalidades públicas y privadas.
- **Backend:** expone los endpoints de la API REST, procesa las solicitudes, aplica las validaciones y ejecuta las operaciones sobre los datos.
- **Base de datos:** almacena la información persistente utilizada por la aplicación.
- **Autenticación y autorización:** controlan el acceso a las funcionalidades privadas.
- **Despliegue en la nube:** permite acceder al frontend y al backend mediante sus respectivas URL.

## 🛠️ Tecnologías

La selección definitiva de tecnologías se establecerá durante la implementación, respetando los requerimientos de la materia.

| Componente | Tecnologías consideradas |
|---|---|
| Frontend | React, Vite, React Router DOM |
| Formularios y validaciones | React Hook Form, Joi |
| Backend | Node.js, Express |
| Base de datos | MongoDB |
| Modelado de datos | Mongoose |
| Comunicación | HTTP / API REST |
| Control de versiones | Git y GitHub |
| Despliegue | Vercel y servicios compatibles con la base de datos |

## 🔒 Seguridad y validaciones

El sistema contemplará controles para proteger las operaciones privadas y mantener la integridad de los datos.

- Validación de los datos ingresados en los formularios.
- Validación de las solicitudes recibidas por el backend.
- Protección de las rutas privadas.
- Control de acceso a las operaciones de gestión.
- Manejo de errores y respuestas de la API.
- Confirmación antes de ejecutar eliminaciones físicas.

La protección de las rutas deberá aplicarse también en el backend, no únicamente en la navegación del frontend.

## 🧪 Pruebas y criterios de funcionamiento

Durante el desarrollo se verificará que:

- La página pública obtenga los datos desde la API.
- El inicio de sesión valide las credenciales y gestione los errores.
- Las rutas privadas no permitan el acceso sin autenticación.
- Las operaciones de creación, consulta, modificación y eliminación funcionen correctamente.
- Los cambios persistan en la base de datos.
- Las modificaciones pertinentes se reflejen en la pantalla pública.
- La eliminación incluya un modal de confirmación con opciones para cancelar o continuar.
- El cierre de sesión redirija al usuario a la página pública.

## 📦 Organización de los repositorios

El proyecto se organizará en dos repositorios independientes:

- **Invertiva Frontend:** interfaz de usuario, navegación, formularios y consumo de la API.
- **Invertiva Backend:** API REST, lógica de negocio, validaciones, autenticación y acceso a la base de datos.

Ambos repositorios contarán con un historial de commits que permita seguir la evolución del desarrollo.

## 🚧 Alcance inicial

La primera versión de Invertiva se centrará en:

1. La consulta pública del ranking de acciones.
2. La autenticación de usuarios.
3. La protección de las rutas privadas.
4. La gestión CRUD de portafolios y activos.
5. La persistencia y actualización de los datos.
6. El despliegue de los componentes y su comunicación.

El módulo de educación financiera queda fuera del alcance inicial y podrá retomarse en una etapa posterior, una vez completadas las funcionalidades principales.

## 🗺️ Estado del proyecto

**Estado:** en planificación y desarrollo.

Las funcionalidades descriptas representan el alcance previsto del proyecto. Su estado de implementación se actualizará a medida que avance el desarrollo.

---

**Invertiva** — Consulta, organiza y gestiona tus inversiones desde una plataforma web.
