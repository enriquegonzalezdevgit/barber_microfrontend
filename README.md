# AppSalon: reserva de citas

Cliente web para reservar citas en una barbería o salón. Consume la API [barber_-backend_microservices](https://github.com/enriquegonzalezdevgit/barber_-backend_microservices).

## Funcionalidades

- Registro con confirmación por correo, inicio de sesión y recuperación de contraseña
- Reserva, edición y cancelación de citas, con las horas ocupadas bloqueadas
- Rutas protegidas para clientes y administración
- Panel de administración con las próximas citas

## Tecnologías

Vue 3 (Composition API), Pinia, Vue Router, Axios, FormKit, Tailwind CSS y Vite.

## Puesta en marcha

Requiere Node.js 18 o superior.

```bash
npm install
cp .env.example .env   # completa los valores
npm run dev
```

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo en http://localhost:5173 |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de producción |

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API, por ejemplo `http://localhost:4000/api` |

## Notas

El origen del cliente (`http://localhost:5173`) debe estar permitido en la configuración CORS de la API.
