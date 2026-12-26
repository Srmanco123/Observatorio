# DESIGN.md — Observatorio del Gobierno (v50, 18/12/2026)

## Tema
Tinta y papel · estilo «bordes visibles» · sigue el modo claro/oscuro del sistema.
Sin color de marca: el acento es la propia tinta. El color se reserva para los datos (partidos, situación judicial, criterios).

## Tokens
- Paleta: los tokens del tipo Data del artefacto (`--color-bg`, `--color-panel`, `--color-fg`, `--color-fg-muted`, `--color-border-line`, `--color-ok/warn/bad`). `--color-accent` = `--color-fg`.
- Colores de partido: mapa `PC` de secciones.js. No cambian con el tema.
- Fuentes: títulos `--font-anthropic-serif` (600), texto `--font-anthropic-sans`, cifras y migas `--ob-mono` (ui-monospace) con `tabular-nums`. No se cargan fuentes externas.
- Radios: tarjetas y baldosas 10 px; píldoras 999 px; botones del menú 8 px.
- Movimiento: hover 180 ms ease-out; todo se para con `prefers-reduced-motion`.
- Cortes: ≤ 860 px móvil (barra inferior + cajón); ≥ 1240 px índice de página a la derecha.

## Estructura (secciones → páginas)
- Inicio
- Quién manda: Gobiernos · Congreso · Elecciones · Instituciones · Partidos y tránsfugas (incluye «Cambios de partido»)
- Tu comunidad: Gobierno regional · Patrimonio de consejeros · Gobierno e instituciones
- El dinero: Presupuesto · Contratos · Coste del Gobierno · Público y privado · Fundaciones
- Cuentas pendientes: Casos · Quién queda fuera · Por partido y gobierno · Lo que tarda la justicia · Patrimonio declarado · Viviendas y coches · Puertas giratorias
- Quién lo cuenta: Los medios · Quién les paga · Falsedades probadas · Pleitos con políticos
- El país en cifras: 7 páginas
- Fuentes y método: al pie de la columna lateral

## Piezas en uso
- 26 Columna lateral con secciones y páginas de la sección activa · v50
- 82 Barra inferior fija en móvil; «Más» abre la columna como cajón con velo (Esc cierra) · v50
- 23 Migas «Sección › Página» e índice «En esta página» que sigue el scroll (≥ 1240 px) · v50
- 75 Baldosas de portada: una pregunta por sección · v50
- «Lo último»: seis casos con cambio más reciente, abre la ficha · v50
- Todas las gráficas abiertas; solo las tablas de más de 12 filas se recortan con «Ver la tabla completa» · v51 (el plegado de tarjetas de v50 se retiró: escondía las gráficas)
- Mapa de tramas: página propia con todos los casos e implicados, zoom, buscador y panel lateral al pulsar · v51
- Chip «se puede pulsar» en las tarjetas interactivas · v51
- Menú lateral con todas las páginas siempre a la vista; baldosas de portada con enlace a cada página · v51
- Anterior / siguiente al pie de cada página · v50
- Cabecera de página: título + una línea de entradilla · v50
- KPI con filete superior y cifra en mono · v50
- Mapa de relaciones izquierda→derecha (Pleitos) como patrón preferido de Manuel
- Cronología 1996-2026 entera en portada («no me la acortes»)
- Buscador global de personas, casos, empresas y medios (ya existía)

## Piezas descartadas
- Plegar tarjetas enteras (v50): Manuel lo encontró poco visual
- Mega-menú y dos filas de pestañas arriba (se eligió columna lateral)
- Cambiar a un tema con color de marca (terracota, Boletín): el acento podía confundirse con un partido

## Reglas de esta app
- No tocar datos ni cálculos al cambiar el aspecto. Los identificadores de página antiguos se conservan (`pid`) para que los enlaces sigan funcionando.
- Mismo criterio para todos los partidos; presunción de inocencia; nunca datos personales; nada de expansion.com ni datosmacro.
- Todo se publica en el artefacto y en GitHub (Srmanco123/Observatorio) después de cada cambio.
- Comprobación: 0 errores y sin desbordamiento horizontal en todas las páginas a 1400 y 390 px, y con una comunidad seleccionada.

## Historial
- v50 · 18/12/2026 · Reestructuración: 6 secciones por pregunta, columna lateral, portada nueva, detalle plegado, índice de página, tema tinta y papel.
- v51 · 18/12/2026 · Más visual: gráficas abiertas, Mapa de tramas, menú desplegado, menos texto a la vista.
- v52 · 26 dic 2026 · «El dinero» gana dos páginas al principio: **Recaudación** (por impuesto y año, por gobierno, presión fiscal frente a la UE, quién paga, lo que recibe cada comunidad) y **Deuda** (qué gobierno endeudó más, serie trimestral, intereses por gobierno, por persona, déficit con y sin intereses, comunidades, Seguridad Social, deuda bancaria de los partidos). Piezas nuevas reutilizables en secciones.js: `tChart` (serie temporal con franja de gobiernos), `gobBars` (barras por gobierno con cero central), `hRows`, `segBtns`. Las cifras por gobierno son cálculo propio y lo dicen. Pendiente: mayores deudores de Hacienda (la lista oficial no se pudo leer; la tarjeta `#de-deud` existe pero no se muestra).
- v53 · 26 dic 2026 · Reorganización visual aprobada sobre bocetos (artefacto «Observatorio · bocetos v53»). **Menú**: carril de 7 iconos (secciones) + Fuentes; las páginas de cada sección pasan a pestañas en píldora arriba; en móvil, barra inferior con los 7 iconos (desaparece «Más»). **Portada**: panel de seis bloques, uno por pregunta, con cifra clave y mini-gráfica (datos en `portada_panel`, generados por `panel/panel.py`: volver a ejecutarlo cuando cambien congreso, casos, pleitos o deuda); se ocultan los KPI antiguos; la cronología sigue entera. **Página tipo**: una tarjeta cada vez; los títulos de las tarjetas son las píldoras de pregunta (`stage()`), con «Ver todas seguidas» como salida; el índice lateral desaparece. **Respuesta al lado** (`ansBox`): frase y tres cifras calculadas de los datos; hecha en Recaudación y Deuda, pendiente en el resto. **Caras**: iniciales con el color del partido (sin fotos de políticos): tarjeta «Quién se sienta en el Consejo de Ministros» y cabecera de las fichas de persona, consejero y diputado.
