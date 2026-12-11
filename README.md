# Joyería Gemma

Aplicación web para administrar una joyería. Permite consultar productos, gestionar clientes y relacionar los productos con sus respectivos clientes.


## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Roles de usuario y administrador.
- Consulta y filtrado de productos por categoría.
- CRUD de productos y clientes (solo administrador).
- Asociación de productos con clientes.

### Roles

- Administrador: puede consultar, crear, editar y eliminar productos y clientes.
- Usuario: puede iniciar sesión y consultar los productos y sus detalles.

Los usuarios que se registran desde la aplicación reciben el rol `usuario`. El rol `admin` se asigna manualmente desde la base de datos.

## Instalación y ejecución

### 1. Configurar el backend

Abrir una terminal en la carpeta `back` e instalar las dependencias:
cd back
npm install

Crear un archivo `.env` dentro de la carpeta `back` con las siguientes variables:
MONGO_URI="TU_URI_DE_MONGODB_ATLAS"
JWT_SECRET="TU_CLAVE_SECRETA"


Reemplazar los valores de ejemplo por los datos correspondientes. Luego iniciar el servidor:
npm run dev


El backend se ejecuta en `http://localhost:3333`.

### 2. Configurar el frontend

Abrir otra terminal en la carpeta `front` e instalar las dependencias:
cd front
npm install
npm run dev
