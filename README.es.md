# 🎙️ Cliente no Tom (cada cliente con su propia voz)

[![Cliente no Tom: varios clientes, cada uno con su propia voz](guia/assets/banner-es.jpg)](https://inematds.github.io/cliente-no-tom/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Un kit gratuito para una agencia pequeña o para quien gestiona las redes sociales de varios clientes con ayuda de Claude. El kit reúne la voz y las reglas de cada cliente en una ficha que la IA lee antes de escribir. También incluye textos listos para pedir planes de contenido, guiones, textos para publicaciones, anuncios y revisiones. Cada corrección del cliente se convierte en una regla para la siguiente entrega. Una página en el navegador verifica lo que se puede contar y compara las horas por pieza. Solo necesitas una cuenta de Claude para usarlo, sin programar.

## 📖 Guía de uso

Guía completa (página de presentación y paso a paso) en **https://inematds.github.io/cliente-no-tom/guia/es/**

Mesa del equipo, con un botón para copiar cada texto, en **https://inematds.github.io/cliente-no-tom/kit/mesa/?l=es**

## Tres perspectivas

| Perspectiva | Dónde | Para qué |
|---|---|---|
| **Roadmap (ruta)** | [la guía](https://inematds.github.io/cliente-no-tom/guia/es/) | entender el proceso y decidir si te sirve |
| **Playbook** | [PLAYBOOK.md](PLAYBOOK.es.md) | desde la primera ficha hasta el segundo mes de medición |
| **Kit** | la carpeta [kit/](kit/) | plantilla de ficha, textos de las etapas, hoja del equipo y mesa |

## Qué incluye el kit

Este kit te ayuda a crear contenido con la IA para varios clientes, mantener la voz de cada uno y seguir un proceso que cualquiera del equipo puede repetir. Para eso, recibes lo siguiente:

**Las piezas principales**

- **[Plantilla de la ficha del cliente](kit/es/dossie-modelo.md)**: reúne en un archivo la voz, las reglas, los límites, los datos confirmados y los ejemplos de cada cliente.
- **[Instrucción para armar la ficha](kit/es/etapas/0-montar-o-dossie.txt)**: convierte conversaciones y publicaciones anteriores en una ficha y enumera hasta 10 preguntas que todavía debes hacerle al cliente.
- **[Instrucciones del proyecto en Claude](kit/es/instrucoes-do-projeto.txt)**: le indica a la IA que lea la ficha antes de escribir, cumpla las reglas y marque los datos que faltan por confirmar.
- **[Instrucciones para crear el contenido del mes](kit/es/etapas)**: le piden a la IA el plan del mes, los guiones, los textos para acompañar las publicaciones y tres versiones de un anuncio, con una instrucción lista para cada etapa.
- **[Revisión por separado](kit/es/etapas/5-revisao.txt)**: le pide a la IA que apruebe, pida una revisión o rechace cada pieza y que indique la regla, el fragmento correspondiente y cómo corregirlo.
- **[El ajuste que se convierte en regla](kit/es/etapas/6-ajuste-do-cliente.txt)**: pide la pieza corregida y el texto listo para agregar a la ficha lo que el cliente quiere que se aplique en las próximas entregas.
- **[Espacio de trabajo del equipo](kit/mesa/index.html)**: reúne las instrucciones con un botón para copiarlas y señala problemas en la ficha, palabras prohibidas, límites superados y números por confirmar.
- **[Hoja de cálculo y registro de horas](kit/es/horas.csv)**: registra las horas por etapa, y el espacio de trabajo compara los minutos por pieza del primer mes con los del más reciente.

**Qué más incluye**

- **[Guía rápida del equipo](kit/es/folha-da-equipe.md)**: muestra en una página qué pegar en cada etapa, qué obtienes y qué revisar antes de seguir.
- **[Playbook](PLAYBOOK.es.md)**: explica el proceso desde la primera ficha hasta el segundo mes de registro de horas, con pasos de revisión y soluciones para problemas comunes.
- **[Ejemplos completos](exemplos)**: muestran las fichas de una panadería y una abogada ficticias, piezas con errores y una hoja de cálculo con el registro de horas.
- **[Pruebas y resultados (en portugués)](bancada/RESULTADOS.md)**: muestran qué se probó con clientes ficticios, qué falló y qué límites se encontraron. Para repetir las pruebas necesitas Node y Claude Code.

## El proceso, de principio a fin

🧠 Tú trabajas con ayuda de Claude · ⚙️ La mesa del equipo hace las comprobaciones en el navegador.

| # | Paso | Qué usar | Quién |
|---|---|---|---|
| 1 | Registrar las horas de un mes con tu forma de trabajo actual | [`kit/es/horas.csv`](kit/es/horas.csv) | 🧠 |
| 2 | Preparar la ficha de un cliente | [`0-montar-o-dossie.txt`](kit/es/etapas/0-montar-o-dossie.txt) + [`dossie-modelo.md`](kit/es/dossie-modelo.md) | 🧠 |
| 3 | Verificar que la ficha esté completa | mesa, pestaña Ficha | ⚙️ |
| 4 | Crear un proyecto en Claude solo para ese cliente, con las instrucciones y la ficha | [`instrucoes-do-projeto.txt`](kit/es/instrucoes-do-projeto.txt) | 🧠 |
| 5 | Pedir el plan de contenido y validarlo con el cliente | [`1-pauta-do-mes.txt`](kit/es/etapas/1-pauta-do-mes.txt) | 🧠 |
| 6 | Escribir guiones, textos para publicaciones y anuncios | etapas [2](kit/es/etapas/2-roteiros.txt), [3](kit/es/etapas/3-legendas.txt) y [4](kit/es/etapas/4-trafego-pago.txt) | 🧠 |
| 7 | Revisar en una conversación nueva | [`5-revisao.txt`](kit/es/etapas/5-revisao.txt) | 🧠 |
| 8 | Verificar palabras, longitudes y números | mesa, pestaña Piezas | ⚙️ |
| 9 | Leer todo y enviárselo al cliente | tú | 🧠 |
| 10 | Convertir la respuesta del cliente en una regla y reemplazar la ficha en el proyecto | [`6-ajuste-do-cliente.txt`](kit/es/etapas/6-ajuste-do-cliente.txt) | 🧠 |
| 11 | Comparar las horas por pieza | mesa, pestaña Horas | ⚙️ |

La [hoja del equipo](kit/es/folha-da-equipe.md) cabe en una página para colgar en la pared.

## Qué medimos (22/12/2026)

Con tres clientes ficticios, se rechazaron los 45 de 45 textos para publicaciones con errores introducidos a propósito, en cada caso por la regla correspondiente, y se aprobaron los 18 de 18 textos correctos. La frase que pidió el cliente pasó de aparecer en 0 textos a aparecer en 12 de 12 después de incorporar el ajuste a la ficha. Los errores eran evidentes y los introdujimos nosotros. No medimos las horas. Los fallos que encontramos y los límites de la prueba están en [bancada/RESULTADOS.md](bancada/RESULTADOS.md). Tanto ese archivo como los materiales de los clientes de prueba están en portugués.

---

## Instalación técnica

Para usar el kit sin conexión, descarga el repositorio y abre `kit/mesa/index.html` con doble clic. No requiere instalación.

```bash
git clone https://github.com/inematds/cliente-no-tom
```

La mesa usa HTML y JavaScript puros, sin dependencias ni servidor. Todo lo que pegues en ella se queda en el navegador.

| Archivo | Qué hace |
|---|---|
| `kit/mesa/regras.js` | lee la ficha según el número de cada sección y verifica las piezas y las horas |
| `kit/mesa/kit.js` | contiene una copia de los textos del kit para la página y se genera automáticamente |
| `gera-mesa.mjs` | vuelve a generar `kit.js` cuando cambia un texto |
| `bancada/bancada.mjs` | prueba los textos del kit con los clientes ficticios |
| `exemplos/` | contiene las fichas completas de la panadería y la abogada ficticias |

### Pruebas (Node 20 o posterior)

```bash
node --test tests/*.test.js
node gera-mesa.mjs --confere
```

La prueba de la interfaz requiere Playwright. Ejecuta `PLAYWRIGHT=<carpeta de Playwright> node tests/tela.mjs`.

### Qué no verifica la mesa

La etapa 5 y quien lee el texto se encargan de revisar el tono de voz, las promesas exageradas y las reglas que dependen del significado, como «no hablar de salud». La alerta numérica tiene en cuenta la unidad o la moneda, así que distingue entre R$ 31 y 31 años. «Cuatro de la tarde» pasa la verificación.

## Licencia

[MIT](LICENSE). Los clientes de los ejemplos son ficticios.
