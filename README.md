# Futbol Manager

Aplicación en **Angular** para gestionar la plantilla, la convocatoria y los partidos de un equipo de fútbol. La hice como práctica del CFGS de **Desarrollo de Aplicaciones Web (DAW)**.

![Plantilla del equipo](docs/plantilla.png)

**Tecnologías:** Angular 19 · TypeScript · Signals · Reactive Forms · Angular Router · CSS

---

## Funcionalidades

- **Inicio:** resumen del equipo.
- **Plantilla:** todos los jugadores en tarjetas, con **buscador por nombre** y **filtro por posición**.
- **Convocatoria:** convocar y retirar jugadores, como máximo 18. No deja convocar a jugadores lesionados o sancionados, ni convocar dos veces al mismo.
- **Partidos:** próximos partidos y resultados, con la competición y si se juega en casa o fuera.
- **Añadir jugador:** formulario con validaciones, por ejemplo:
  - código con formato `JUG-0000`;
  - dorsal entre 1 y 99;
  - edad entre 16 y 45;
  - no permite repetir un código o un dorsal que ya exista.
- **Página 404** para las rutas que no existen.

## Capturas

| Inicio | Convocatoria | Añadir jugador |
|---|---|---|
| ![Inicio](docs/inicio.png) | ![Convocatoria](docs/convocatoria.png) | ![Añadir jugador](docs/anadir-jugador.png) |

## Puesta en marcha

Necesitas **Node.js** y **npm**.

```bash
git clone https://github.com/juankei/futbol-manager.git
cd futbol-manager
npm install
npm start
```

Después abre <http://localhost:4200>.

> Los datos están en memoria: al recargar la página, la plantilla y la convocatoria vuelven a su estado inicial.

## Estructura

```
src/app/
├── models/        # Jugador y Partido (interfaces y tipos)
├── services/      # JugadoresService, ConvocatoriaService, PartidosService
├── components/    # Componentes reutilizables: navbar, jugador-card, partido-card
├── pages/         # Una página por ruta: inicio, plantilla, convocatoria, partidos, añadir jugador, 404
└── app.routes.ts  # Rutas de la aplicación
```

- **Los servicios guardan los datos y las reglas**, como el máximo de convocados o la comprobación de duplicados. Los componentes solo muestran la información y llaman a los servicios.
- **El estado se maneja con signals:** `signal` guarda los datos y `computed` calcula valores derivados, como la lista filtrada de la plantilla o el total de convocados.
- **Los componentes de tarjeta** (`jugador-card`, `partido-card`) se reutilizan en varias páginas.