# Proyecto Frontend MVC - FIA

Proyecto frontend ejecutable con HTML, CSS y JavaScript usando una estructura tipo MVC.

## Tema
Facultad de Ingeniería y Arquitectura - FIA  
Color principal: naranja  
Objetivo: invitar a estudiantes, docentes e invitados a participar en actividades académicas.

## Credenciales de prueba

Correo:

```txt
admin@fia.edu.pe
```

Contraseña:

```txt
123456
```

## Estructura del proyecto

```txt
FIA_Frontend_MVC/
│
├── index.html
├── views/
│   ├── login.html
│   ├── dashboard.html
│   ├── participantes.html
│   └── actividades.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── model/
│   │   ├── UserModel.js
│   │   ├── ParticipantModel.js
│   │   └── ActivityModel.js
│   │
│   ├── view/
│   │   ├── LoginView.js
│   │   ├── DashboardView.js
│   │   ├── ParticipantView.js
│   │   └── ActivityView.js
│   │
│   ├── controller/
│   │   ├── loginController.js
│   │   ├── dashboardController.js
│   │   ├── participantController.js
│   │   └── activityController.js
│   │
│   └── utils/
│       └── auth.js
│
└── assets/
    ├── img/
    └── icons/
```

## Cómo ejecutar

### Opción 1: Abrir directamente

Abre el archivo:

```txt
index.html
```

Luego entra al botón **Ingresar al sistema**.

### Opción 2: Ejecutar con Live Server

1. Abre la carpeta en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Clic derecho en `index.html`.
4. Selecciona **Open with Live Server**.

## Qué incluye

- Página de bienvenida FIA.
- Login estructurado.
- Dashboard interactivo.
- Formulario CRUD de participantes.
- Formulario de actividades.
- Persistencia temporal con `localStorage`.
- Separación por Modelo, Vista y Controlador.
