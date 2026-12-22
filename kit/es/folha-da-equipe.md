# Hoja del equipo

Una página para quien se encargue del mes de un cliente. Cada etapa es una **conversación nueva** dentro del proyecto del cliente en Claude. Los textos, con un botón para copiar, están en la mesa del equipo (`mesa/index.html`, se abre con dos clics).

| # | Etapa | Qué pegas | Qué obtienes | Qué revisas antes de seguir |
|---|---|---|---|---|
| 1 | Pauta del mes | `1-pauta-do-mes.txt` + objetivo, fechas | tabla del mes | ¿el cliente aprobó la pauta? |
| 2 | Guiones | `2-roteiros.txt` + filas aprobadas | reels, carruseles, stories | ¿puedes grabar sin preguntar nada? |
| 3 | Leyendas | `3-legendas.txt` + guiones | una por pieza | ¿la primera línea funciona por sí sola? |
| 4 | Anuncios | `4-trafego-pago.txt` + la pieza que funcionó bien | 3 versiones | ¿la invitación corresponde al objetivo? |
| 5 | Revisión | `5-revisao.txt` + todas las piezas | APROBAR, REVISAR o RECHAZAR | ¿cada pieza tiene una fila en la tabla? pestaña Piezas de la mesa + lectura por una persona |
| 6 | Ajuste | `6-ajuste-do-cliente.txt` + la respuesta del cliente | pieza corregida + líneas de la ficha | ¿la ficha actualizada está en el proyecto? |

En la guía, la ficha cuenta como etapa 1, y por eso la pauta aparece allí como etapa 2. Aquí se usan los números de los archivos.

## Tres reglas de la casa

1. **La revisión siempre se hace en una conversación nueva.** Quien acaba de escribir defiende su propio texto, y eso también pasa con la IA.
2. **Nada se envía al cliente sin que una persona lo lea.** El veredicto indica qué revisar primero; no sustituye la lectura.
3. **Si el ajuste no quedó en la ficha, es como si no se hubiera hecho.** Claude no lleva la información de una conversación a otra: actualiza el archivo y reemplázalo en el proyecto (quita el anterior, para que no queden dos).

## Anota las horas

Abre `horas.csv` en la hoja de cálculo que ya usa el equipo. Una fila por etapa: mes, cliente, etapa, horas, cuántas piezas salieron. Si dos personas trabajan en la misma etapa: suma las horas en una sola fila, para no contar la pieza dos veces. Empieza **un mes antes** de usar el kit, o reconstruye de memoria el último mes y márcalo como estimación. Después pega los datos en la pestaña Horas de la mesa: la pestaña compara a cada cliente consigo mismo, en horas **por pieza**, porque un mes con más piezas requiere más horas aunque el trabajo vaya mejor.
