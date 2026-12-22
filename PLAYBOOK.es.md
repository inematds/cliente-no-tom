# Playbook: de la primera ficha al segundo mes de medición

**🇧🇷 [Português](PLAYBOOK.md) · 🇺🇸 [English](PLAYBOOK.en.md) · 🇪🇸 [Español](PLAYBOOK.es.md)**

## 1. Lo que vas a armar

```text
material del cliente ─▶ ficha ─▶ proyecto en Claude ─▶ plan de contenidos ─▶ guiones ─▶ textos para redes ─▶ anuncios
                          ▲                                                                                     │
                          │                                                                                     ▼
                     regla nueva ◀──── ajuste ◀──── respuesta del cliente ◀──── lectura ◀──── mesa ◀──── revisión
```

## 2. Antes de empezar

| Qué necesitas | Qué verificar | Costo (22/12/2026) |
|---|---|---|
| Cuenta en Claude | puedes crear un proyecto | la cuenta gratuita permite hasta cinco proyectos |
| Carpeta compartida por el equipo (Drive, Dropbox) | todos pueden abrir el mismo archivo | la que ya usas |
| Hoja de cálculo para registrar las horas | una fila por etapa | la que ya usas |

## 3. Cómo queda la carpeta

```text
Agência/
├── kit/                    los textos, iguales para todos los clientes
├── padaria/
│   ├── ficha.md           la ficha oficial, de la que se hace una copia para el proyecto
│   ├── historico/          fichas anteriores, con la fecha en el nombre
│   └── 2027-01/            plan de contenidos, piezas y respuesta del cliente
├── advogada/
│   └── …
└── horas.csv
```

## 4. Pasos

### Paso 1: registrar las horas antes de empezar · 🧠 tú

Elige dos o tres clientes. Durante un mes, cada persona registra el mes, el cliente, la etapa, las horas y cuántas piezas produjo. Si dos personas trabajan en la misma etapa, suma sus horas en una sola fila. Usa siempre los mismos nombres para las etapas.

**Verifica:** pega los datos en la pestaña Horas de la [mesa del equipo](https://inematds.github.io/cliente-no-tom/kit/mesa/?l=es). Si solo hay un mes, la mesa te avisa que necesita dos. Asegúrate de que la mesa reconozca todas las filas.

### Paso 2: reunir el material de un cliente · 🧠 tú

Reúne conversaciones, el brief, tres textos aprobados y dos rechazados con el motivo del rechazo. Quita las contraseñas, los documentos y los datos personales. ¿No tienes material? Pídele un audio de cinco minutos en el que cuente cómo atiende a sus clientes, qué nunca diría y qué le molesta de las publicaciones de otros.

### Paso 3: armar la ficha · 🧠 tú, con Claude

Abre una conversación nueva, adjunta `kit/es/dossie-modelo.md`, pega el texto de `kit/es/etapas/0-montar-o-dossie.txt` y agrega el material al final.

**Verifica:** abre la pestaña Ficha de la mesa del equipo. Allí verás los campos que siguen entre corchetes. Hazle esas preguntas al cliente. Después, lee la sección 4 en voz alta a alguien que conozca al cliente.

### Paso 4: crear el proyecto del cliente · 🧠 tú

En Claude, crea un proyecto con el nombre del cliente. Pega el contenido de `kit/es/instrucoes-do-projeto.txt` en las instrucciones del proyecto y agrega `ficha.md` a sus archivos.

**Verifica:** en una conversación del proyecto, pregunta «¿Cuáles son las reglas R1 y R2 y cuáles son las palabras prohibidas?». La respuesta debe coincidir con el archivo.

### Paso 5: ejecutar el plan del mes · 🧠 tú

Abre una conversación nueva por etapa, de la 1 a la 4. Guarda cada resultado en la carpeta del mes. El cliente aprueba el plan de contenidos antes de que pidas los guiones.

**Verifica:** cada pieza empieza con `### PIEZA 1 · tipo · título`. Sin esa línea, la mesa del equipo no puede identificarla.

### Paso 6: revisar · 🧠 tú + ⚙️ mesa del equipo

Abre una conversación nueva con `5-revisao.txt` y todas las piezas. Después, pega esas mismas piezas en la pestaña Piezas.

**Verifica:** cada pieza aparece en la tabla, con al menos una fila. Corrige las piezas marcadas como RECHAZAR o REVISAR, vuelve a revisar solo lo que cambió y lee todo antes de enviarlo.

### Paso 7: guardar el ajuste · 🧠 tú

Pega la respuesta del cliente en `6-ajuste-do-cliente.txt`. Copia la ficha actual a `historico/`, agrega las líneas nuevas a `ficha.md` y reemplaza el archivo del proyecto. Quita el anterior antes de agregar el nuevo.

**Verifica:** repite la pregunta del paso 4 para comprobar que Claude incluye la nueva regla. Después, pídele un texto para redes y comprueba que la cumpla.

### Paso 8: comparar · ⚙️ mesa del equipo

Al final del segundo mes, pega los datos de la hoja de cálculo en la pestaña Horas. La mesa te muestra cuántos minutos lleva cada pieza ahora y cuántos llevaba antes, además de la etapa que todavía consume más horas. Esa es la próxima que debes mejorar.

## 5. Prueba antes de confiar

Toma una buena pieza del cliente y estropéala a propósito. Agrega una palabra prohibida, un precio inventado y una promesa que el cliente no haría. Ejecuta la etapa 5 y usa la pestaña Piezas. Si algún error pasa desapercibido, la regla es demasiado vaga. Reescríbela hasta que puedas comprobar si se cumple.

| Vago | Se puede verificar |
|---|---|
| sé más directo | la primera frase tiene hasta 12 palabras |
| no fuerces la venta | Se permite como máximo una invitación por pieza |
| cuidado con las promesas | Solo se pueden mencionar plazos o resultados que figuren en la sección 8 |

En Cliente no Tom (que significa «el cliente en el tono adecuado»), `bancada/RESULTADOS.md` y los materiales de los clientes de prueba de `bancada/` están en portugués.

## 6. Cuando algo sale mal

| Síntoma | Causa común | Solución |
|---|---|---|
| texto genérico | la sección 4 tiene adjetivos y le faltan frases reales | copia tres frases del cliente tomadas de un audio |
| la regla nueva no se aplica | quedó en la conversación y falta en el archivo | reemplaza la ficha del proyecto |
| la IA sigue una regla anterior | hay dos fichas en el proyecto | elimina la anterior |
| aparecen muchos [CONFIRMAR] | falta información en la sección 8 | reúne todas las preguntas para el cliente en una sola lista |
| la revisión rechaza todo | la regla es demasiado amplia | indica en qué casos no se aplica la regla |

## 7. Cuándo automatizar

Después de un mes entero de trabajo manual, automatiza solo la etapa que se ejecutó de la misma manera tres veces seguidas. En los planes de pago, Claude empieza a buscar fragmentos cuando los archivos del proyecto se acercan al límite, así que no hace falta armar un sistema de búsqueda para eso.
