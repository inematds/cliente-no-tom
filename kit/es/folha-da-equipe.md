# Hoja del equipo

Una página para quien va a gestionar el mes de un cliente. Cada etapa es una **conversación nueva** dentro del proyecto del cliente en Claude. Los textos, con un botón para copiarlos, están en la mesa del equipo (`mesa/index.html`, se abre con dos clics).

| # | Etapa | Qué pegas | Qué obtienes | Qué verificas antes de seguir |
|---|---|---|---|---|
| 1 | Pauta del mes | `1-pauta-do-mes.txt` + objetivo, fechas | tabla del mes | ¿el cliente aprobó la pauta? |
| 2 | Guiones | `2-roteiros.txt` + filas aprobadas | reels, carruseles, stories | ¿se puede grabar sin hacer preguntas? |
| 3 | Leyendas | `3-legendas.txt` + guiones | una por pieza | ¿la primera línea funciona por sí sola? |
| 4 | Anuncios | `4-trafego-pago.txt` + la pieza que dio buenos resultados | 3 versiones | ¿la invitación corresponde al objetivo? |
| 5 | Revisión | `5-revisao.txt` + todas las piezas | APROBAR, REVISAR o RECHAZAR | ¿cada pieza tiene una fila en la tabla? pestaña Piezas de la mesa + revisión de una persona |
| 6 | Ajuste | `6-ajuste-do-cliente.txt` + la respuesta del cliente | pieza corregida + líneas de la ficha | ¿la ficha actualizada está en el proyecto? |

## Tres reglas de la casa

1. **La revisión siempre se hace en una conversación nueva.** Quien acaba de escribir defiende su propio texto, y eso también vale para la IA.
2. **Nada se envía al cliente sin que alguien lo lea.** El veredicto te dice dónde mirar primero; no sustituye la lectura.
3. **Si un ajuste no quedó en la ficha, no se hizo.** Claude no lleva lo hablado de una conversación a otra: actualiza el archivo y reemplaza el del proyecto (quita el anterior, para que no queden dos).

## Anota las horas

Abre `horas.csv` en la hoja de cálculo que ya usa el equipo. Una fila por etapa: mes, cliente, etapa, horas, cuántas piezas salieron. Empieza **un mes antes** de usar el kit, o reconstruye de memoria el último mes y márcalo como estimación. Luego pega los datos en la pestaña Horas de la mesa: ahí se comparan las horas **por pieza**, porque un mes con más piezas requiere más horas aunque el proceso vaya mejor.
