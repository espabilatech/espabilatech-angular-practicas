# Semana 1 · La cola de solicitudes de soporte

## Recorrido de la semana

- **Recorrido guiado obligatorio.** Lee el ticket, prepara el starter y la rama, reproduce el fallo y dirige dos iteraciones con IA. Revisa el diff, pasa la suite y CI, verifica el despliegue local y revierte una revisión. Cierra con una autoevaluación documentada del diff y una PR contra tu propio main. La revisión de otra persona es voluntaria.
- **Competencias que debes comprender.** Sigue una solicitud desde TypeScript hasta la plantilla. Explica qué hace el evento de un botón, qué cambia en el filtro y por qué un valor desconocido devuelve una lista vacía.
- **Actividades con ayuda.** Instala el workspace y sigue con el instructor un ejemplo de binding y la primera prueba enfocada. Pide ayuda con la primera reversión. Tú debes poder explicar qué cambió al pulsar Abierto.
- **Reto opcional.** Propón un caso adicional para la suite, como una transición repetida entre dos filtros, y explica qué regresión detectaría. El [preview remoto](PREVIEW-REMOTA.md) también es opcional, con un entorno de aula autorizado.
- **Evidencias mínimas para aprobar.** Ticket con un supuesto, dos prompts con una decisión sobre el diff, prueba del defecto antes y después, rama y commit, autoevaluación del diff (o revisión voluntaria con respuesta), resultado de CI, URL funcional y reversión local, y una justificación breve. Se admite acompañamiento durante el recorrido. Explica tú la causa del fallo y una decisión propia. La revisión de la rúbrica debe constatar cada evidencia.

## Ticket empresarial
El equipo de soporte pierde tiempo buscando solicitudes abiertas entre mensajes. Para la primera entrega necesita consultar cuatro ejemplos y alternar entre estados, sin cuentas de usuario ni backend. Pregunta al responsable qué significa «en progreso», si prioridad afecta al orden y qué debería ocurrir si recibe un filtro inesperado. Con los datos del paquete, conserva el orden inicial. Anota supuestos y decisiones en tu PR.

## Requisitos y aceptación
- **NG-1 · Lista.** Muestra asunto, etiqueta de estado en español y prioridad de las cuatro solicitudes sintéticas de `src/requests.ts`. Presenta un total.
- **NG-2 · Filtros.** Usa cuatro botones con nombres visibles Todas, Abierto, En progreso y Resuelto. Los valores internos son `all`, `open`, `in_progress` y `resolved`. Para esa secuencia y vuelta a Todas espera 4, 2, 1, 1, 4. Refleja el botón activo con `aria-pressed`. Funciona con teclado.
- **NG-3 · Entrada desconocida.** La función `filterRequests` y el componente devuelven lista vacía al recibir cualquier otro valor. La vista vacía tiene un mensaje comprensible. El usuario normal solo ve los cuatro controles válidos. Mantén intactos los datos del ticket.
- **NG-4 · Entrega.** El workspace arranca con Angular CLI, pasa las pruebas, construye un sitio estático y permite verificar y revertir la versión en un entorno de pruebas.

## Teoría paso a paso
Empieza por `src/main.ts`. `bootstrapApplication` inicia el componente raíz. Un componente standalone tiene una clase TypeScript, unos metadatos en `@Component` y su propia plantilla. En esta versión de Angular, standalone es el modo predeterminado. `selector` vincula la clase con `<app-root>` en el documento y `templateUrl` apunta al HTML. `import` de TypeScript permite usar símbolos como `Component`. Las importaciones de plantilla sirven para componentes, directivas y pipes que esa plantilla utilice.

En `src/requests.ts`, la interfaz limita la forma de los datos. El tipo unión de estados representa un conjunto pequeño y explícito. `readonly` describe la intención de conservar la fuente. `filterRequests` recibe una colección y un valor y devuelve la vista derivada. Acepta `string` en la frontera para poder probar valores inesperados. Recorre a mano los cuatro registros y predice qué conservarías con `open`.

En una plantilla, `{{ expresión }}` muestra texto, `(click)="acción()"` enlaza el evento y `[attr.aria-pressed]="condición"` enlaza un atributo a los datos del componente. El estado actual vive en `selectedFilter`. Al pulsar un control, `setStatusFilter` actualiza el filtro y la lista visible. `@for` recorre la lista y `track request.id` identifica cada fila. Un `@if` permite mostrar un mensaje alternativo si la lista queda vacía. Por ejemplo, el botón visible «Abierto» envía `open` con `(click)="setStatusFilter('open')"`. Tras el clic, `selectedFilter` vale `open`, la función conserva dos registros y `[attr.aria-pressed]="selectedFilter === 'open'"` refleja que ese botón está activo.

## Preparación
Empieza por [preparar tu repositorio y entregar](PRIMEROS-PASOS-Y-ENTREGA.md). El ZIP se extrae directamente: no contiene una carpeta `alumno/`.

Usa Linux o WSL, un editor, Git 2.28 o superior, Python 3.12, navegador y Node 26.12.1 con npm. Comprueba `node --version`, `npm --version` y `python3 --version`. Si el aula usa nvm y ya dispone de Node, `nvm use` toma la versión de `.nvmrc`; si falta, `nvm install` instala esa versión. Desde esta carpeta ejecuta `npm ci`. Descarga el toolchain público fijado en el lockfile. Angular CLI se instala localmente y no requiere `npm install -g`.

Arranca con `npm start`, que ejecuta `ng serve --host 127.0.0.1`. También puedes usar `npx --no-install ng serve --host 127.0.0.1`. Abre `http://127.0.0.1:4200/` y verás el título del starter. Detén el servidor con Ctrl+C. El starter compila y sus pruebas muestran las partes aún por implementar.

Usa el asistente de programación autorizado del aula. Para un Ollama local ya preparado, `ollama list` muestra los modelos disponibles y `ollama run <modelo-ya-disponible>` abre la sesión. Pasa el ticket, los criterios, `src/requests.ts`, `src/filter.ts`, `src/app.ts`, `src/app.html` y las pruebas pertinentes. Excluye dependencias, tokens y datos reales. Lee el diff antes de aprobar cambios, y ejecuta los comandos de pruebas tú mismo.

## Git y colaboración
Sigue [el recorrido personal](PRIMEROS-PASOS-Y-ENTREGA.md): importa el ZIP como baseline en tu propio `main`, sube ese baseline y crea `feat/filtros`. La PR irá de esa rama a tu propio `main`. Revisa `git diff` antes de cada commit y la pestaña Files changed antes del merge. Tú decides cuándo fusionar tras comprobar tests y CI. La revisión docente o entre compañeros es voluntaria; puedes documentar tu autoevaluación.

## Investigación del error
En tu rama limpia reproduce una respuesta incorrecta que trata cualquier valor desconocido como «Todas»:

```bash
cp casos/filtro-defectuoso.ts src/filter.ts
npm test -- --include=src/filter.spec.ts
git diff -- src/filter.ts
```

El caso desconocido devuelve cuatro identificadores cuando debería devolver cero. Señala la condición exacta y explica por qué las pruebas de filtros válidos pueden seguir verdes. Pide una corrección mínima, revisa el cambio sugerido y ejecuta de nuevo el mismo test. Guarda las salidas y la explicación. Usa `git restore -- src/filter.ts` para volver al starter antes de trabajar en la implementación completa.

## Implementación con IA
**Prompt inicial.** «Lee el ticket y el workspace Angular CLI 22. Conserva App, src/requests.ts y la función filterRequests. Primero resume los criterios y predice los cinco conteos. Propón un diff limitado a src/filter.ts y src/app.html. Usa los cuatro botones y los nombres exactos del ticket, (click), aria-pressed, @for con track por id y un mensaje vacío. Aprovecha el estado y el método existentes. Mantén los datos sintéticos y los tests. Explica qué parte verifica cada requisito».

**Revisión.** Una respuesta que proponga un valor por defecto de «Todas» para todo filtro falla NG-3. Si propone un `select`, la interacción no cumple el ticket de cuatro botones. Pide a la IA comparar su propuesta con el spec y explicar el efecto del evento antes de aceptar el diff.

**Prompt mejorado.** «La prueba de filtro desconocido esperaba [] y obtuvo IDs 1, 2, 3, 4. Separa el caso explícito all de la entrada inválida, conserva la API y el dataset, y explica cómo se llega a la rama vacía en la plantilla. Para los controles usa cuatro botones; demuestra qué atributo cambia tras pulsar Abierto. Devuelve un diff pequeño sin editar los tests». Conserva tus prompts y una revisión con al menos una sugerencia aceptada o rechazada y el motivo.

## Tests y revisión del código
Ejecuta `npm test`. La prueba unitaria importa `src/filter.ts` y prueba los cuatro resultados válidos, el desconocido y la preservación de la colección. La prueba funcional monta tu `App`, pulsa sus botones, lee filas y estado accesible y comprueba la rama vacía. Para diagnosticar un fallo usa `npm test -- --include=src/filter.spec.ts` o su equivalente con `src/app.spec.ts`. Prueba también el teclado en el navegador. El simulador DOM no sustituye esa comprobación.

## Integración continua
Ejecuta `bash ci.sh` desde la carpeta de la práctica. Es un script local de validación, no una pipeline de GitHub. Este paquete no incluye YAML resuelto: debes construirlo con IA siguiendo [la actividad](CONSTRUIR-CI-CON-IA.md). Describe a la IA Node 26.12.1, npm, instalación con lockfile, tests y build, la ruta de trabajo y el evento PR contra tu main. Revisa y explica el workflow antes de guardarlo en la raíz de tu repositorio. La salida local no demuestra que Actions se haya ejecutado: guarda también el enlace del run remoto y su commit cuando exista.

## Despliegue de pruebas y reversión
Tras aprobar las pruebas locales y guardar un commit, genera y sirve el build estático. Angular CLI escribe el contenido que recibe el navegador en `dist/cola/browser`. El script `aula.py` copia esa carpeta como una entrega identificada por el commit. `serve` abre un servidor HTTP en loopback y `verify` comprueba la revisión y el hash del índice servido.

```bash
npm run build
python3 aula.py stage dist/cola/browser "$(git rev-parse --short HEAD)"
python3 aula.py serve
```

En otra terminal ejecuta `python3 aula.py verify "$(git rev-parse --short HEAD)"` y abre `http://127.0.0.1:8765/`. Pulsa Todas, Abierto, En progreso, Resuelto y Todas. Guarda la URL, el commit, los conteos 4 → 2 → 1 → 1 → 4, la prueba de teclado y el SHA-256 devuelto por `verify`. Vincula el rechazo de la entrada inesperada a los tests.

Llama V1 a ese commit. Crea y prueba una segunda revisión que, por ejemplo, aclara un texto de ayuda sin cambiar el comportamiento. Guarda el commit, recompila, prepara V2 con `stage` y compruébala con `verify`. Con el servidor levantado, vuelve a la versión que se comprobó primero mediante `python3 aula.py activate <commit-V1>` y `python3 aula.py verify <commit-V1>`, sustituyendo los marcadores. Refresca y confirma que V1 responde. Ctrl+C detiene el servidor.

### Preview remoto opcional
Repite la entrega con el mismo commit en un host de pruebas del aula, siguiendo [la guía de preview remoto](PREVIEW-REMOTA.md). Usa tu CI si está habilitada y registra la URL de túnel, la rama y el commit.

## Justificación y entrega
Entrega a EspabilaTech el [dossier por enlace](PRIMEROS-PASOS-Y-ENTREGA.md#entrega-a-espabilatech): ticket con supuestos, un esquema datos → clase → plantilla → evento, una salida fallida y la corrección, prompts, diff, commits, revisión, tests y URL verificada. Explica en un párrafo el recorrido de un clic hasta la lista visible y por qué la entrada inesperada deja la lista vacía.

## Rúbrica
Cada fila vale de 0 a 2: 0 sin evidencia, 1 con ayuda o evidencia parcial, 2 autónoma y reproducible. Registra cada fila y revisa las que carezcan de evidencia.

| Competencia | Evidencia para 2 puntos |
| --- | --- |
| Negocio y requisitos | Explica decisión del equipo y vincula los cuatro criterios con evidencias. |
| Diseño y teoría | Sigue datos, componente, plantilla y evento, y explica las fronteras de tipos. |
| IA y revisión de código | Demuestra dos iteraciones, revisa el diff y justifica qué incorpora. |
| Depuración y testing | Reproduce el fallo de filtro desconocido, demuestra la corrección y explica qué comprueba la prueba funcional. |
| Git, colaboración y CI | Rama, commits, autoevaluación documentada o revisión voluntaria y ejecución de CI ligada al commit. |
| Entrega y decisiones | Verifica URL y reversión, y justifica el comportamiento ante una entrada inesperada. |
