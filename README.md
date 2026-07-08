# 🌱 Huertas TIC Colombianas — LMS estático

Plataforma educativa (LMS) que enseña **agricultura urbana y sostenible en Colombia** integrando **TIC** (sensores, IoT, hojas de cálculo, herramientas digitales) bajo un enfoque de **aprendizaje activo basado en competencias**. Es un sitio 100% estático — HTML, CSS y JavaScript puro, sin backend — pensado para desplegarse gratis en GitHub Pages.

## De qué trata el proyecto

Colombia es uno de los países con mayor diversidad agroecológica del mundo: en pocos kilómetros se pasa del calor del Caribe al frío de un páramo andino. Ese contraste es el hilo conductor del curso: en lugar de enseñar "agricultura" en abstracto, la plataforma enseña a **leer las condiciones de un territorio** (altitud, temperatura, humedad) y a **tomar decisiones agrícolas informadas con ayuda de la tecnología**.

El curso combina tres capas que se refuerzan entre sí:

| Capa | Qué aporta |
|---|---|
| 🌾 **Agricultura sostenible** | Principios de agricultura urbana/periurbana, clima, suelo y buenas prácticas ambientales. |
| 💻 **TIC** | Sensores, Arduino/ESP32, IoT, Google Sheets y Canva como herramientas reales de registro, análisis y comunicación. |
| 🎓 **Pedagogía por competencias** | Aprendizaje Basado en Proyectos, aula invertida y trabajo colaborativo, con evaluación formativa continua (rúbrica, portafolio, autoevaluación y coevaluación). |

La identidad visual del sitio ("raíz + circuito") sigue el mismo hilo: paleta de tierra, hoja y arcilla, tipografía editorial (Fraunces) combinada con una sans técnica (Space Grotesk), y un motivo de raíz/circuito repetido en tarjetas y fondos — la huerta y la tecnología creciendo desde la misma base.

## Qué puede hacer cada rol

**Estudiante**
- Revisar el Dashboard con su progreso real y anuncios del curso: el porcentaje se calcula automáticamente según cuántos de los 5 módulos ha abierto y si ya entregó el proyecto final (no es un valor fijo).
- Recorrer los 5 módulos del curso y consultar sus recursos (PDF, video, presentaciones, enlaces); cada módulo se marca como "Visto" al abrirlo.
- Usar **"¿Qué puedo sembrar?"**: ingresa altitud, temperatura y humedad de su terreno y la herramienta recomienda cultivos viables (y explica por qué otros no lo son) contra una base de datos de cultivos colombianos (tomate, papa, café, maíz, cacao, aguacate, yuca, lechuga).
- Participar en el Foro compartiendo avances y fotos de su huerta.
- Entregar el Proyecto Final como un único enlace con todas sus evidencias (informe, fotos, video, presentación).
- Editar su perfil y ver sus estadísticas de progreso.

**Profesor**
- Panel docente con CRUD completo de módulos: crear, editar, eliminar y adjuntar recursos (archivo o enlace) a cada uno.
- Exportar los módulos actuales a JSON, o resetear al contenido original.

## Estructura del proyecto

```
index.html      → landing pública
login.html      → autenticación (usuarios de demo abajo)
dashboard.html  → panel del estudiante
curso.html      → módulos del curso + acceso al examen
plantar.html    → herramienta "¿Qué puedo sembrar?"
forum.html      → foro de estudiantes
profile.html    → perfil del estudiante
teacher.html    → panel docente (CRUD de módulos)
exam.html       → entrega del proyecto final (enlace único)
css/styles.css  → sistema de diseño compartido (tokens, componentes, modo oscuro)
js/             → auth.js (sesión), app.js (tema/logout), plantas.js (motor de recomendación), teacher.js (CRUD)
json/           → users.json, modules.json, crops.json, announcements.json
assets/         → íconos ilustrados de cada cultivo (SVG, sin dependencias externas)
```

## Usuarios de demo

| Usuario | Contraseña | Rol |
|---|---|---|
| `juan` | `1234` | Profesor |
| `4321` | `4321` | Estudiante |
| `4567` | `4567` | Estudiante |
| `7890` | `7890` | Estudiante |

Edita `json/users.json` para agregar o modificar usuarios.

## Desplegar en GitHub Pages

1. Sube todo el contenido del repositorio a la rama `main`.
2. Ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`.
3. Accede a `https://<tu-usuario>.github.io/<tu-repo>/index.html`.

## Notas de seguridad

Este proyecto es una demo educativa. Las contraseñas en texto plano dentro de `json/users.json` y la ausencia de backend no son seguras para producción — no lo uses con datos reales de estudiantes.

## Próximos pasos sugeridos

- Convertir la entrega del proyecto final en un examen real de opción múltiple (preguntas desde JSON, orden aleatorio, temporizador y calificación automática); hoy `exam.html` funciona como entrega de un enlace único con evidencias.
- Simular subida real de archivos (no solo enlaces) guardando en LocalStorage como base64 desde el panel docente.
- Ampliar `json/crops.json` con más cultivos y regiones (Pacífica, Insular).
- Mejorar accesibilidad (lectores de pantalla, navegación por teclado) y pruebas en móviles.
