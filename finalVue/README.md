# finalVue — Gestión Liga Primera División

Aplicación Vue 3 + Vite para gestionar la liga española de fútbol de 1ª división.

## Tecnologías

- Vue 3 
- Vite
- JSON Server 

## Estructura del proyecto

```
src/
├── assets/       
├── components/
│   ├── NavSidebar.vue     
│   ├── PartidoCard.vue     
│   └── NuevoJugadorForm.vue 
├── views/
│   ├── InicioView.vue
│   ├── ClasificacionView.vue
│   ├── JornadasView.vue
│   ├── NuevoPartidoView.vue
│   ├── EquiposView.vue
│   ├── JugadoresView.vue
│   ├── NuevoJugadorView.vue
│   └── EliminarJugadorView.vue
├── router/index.js → Definición de rutas
├── stores/league.js → Pinia store 
├── App.vue
└── main.js
bbdd.json       
```

## Instalación y puesta en marcha

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar la API con JSON Server

En una terminal:

```bash
npx json-server --watch bbdd.json --port 3000
```

La API quedará disponible en `http://localhost:3000`  
Endpoints: `/clubs`, `/matches`, `/players`

### 3. Iniciar la aplicación Vue

En otra terminal:

```bash
npm run dev
```

Abre `http://localhost:5173` en el navegador.

## Funcionalidades implementadas

| Opción menú       | Funcionalidad |
|-------------------|---------------|
| Inicio            | Logo y temporada en curso |
| Clasificación     | Tabla ordenada por puntos; click → jugadores y goles |
| Jornadas          | Selector de jornada; partidos con resultado o inputs para introducirlo; actualiza puntos |
| Nuevo Partido     | Formulario con validación (equipo no puede repetirse en misma jornada) |
| Equipos           | Lista de equipos con jugadores; botón Nuevo Jugador embebido |
| Jugadores         | Panel tres columnas: equipos → jugadores → detalle (sumar goles / eliminar) |
| Nuevo Jugador     | Formulario; si viene de Equipos el equipo viene prellenado y bloqueado |
| Eliminar Jugador  | Dos desplegables encadenados equipo → jugador; botón Eliminar |

