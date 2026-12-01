# Mejor Salud — película de proyecto

## Tratamiento del director
- **Promesa:** una señal cardíaca más legible puede acercar la prevención; tecnología y privacidad deben avanzar juntas.
- **Identidad:** editorial clínico-cinematográfica. Tinta petróleo, jade ECG, marfil cálido y coral contenido; Fraunces-like editorial serif paired with Space Grotesk and JetBrains Mono.
- **Formato y audiencia:** 16:9, presentación web para comunidad universitaria y público interesado en salud.
- **Héroe:** la línea ECG: primero inquietante y fragmentada, luego señal que se limpia, se convierte en conexión y finalmente cierra el emblema.
- **Movimiento:** trazo ECG como hilo conductor, empujes macro con cambios de escala, composición editorial de paneles que se abren y pliegan.
- **Arco:** alerta → señal → método → privacidad → equipo → propósito.
- **Payoff:** el pulso del inicio vuelve como línea completa y termina dentro de un lockup; una resolución visual, no una llamada a comprar ni una promesa clínica.

## Audio spec
- Runtime: 30 s (SCENE_DURATIONS total).
- Music: instrumental cinematográfico contemporáneo, pulso orgánico cercano a 94 BPM, piano íntimo, percusión suave y textura electrónica discreta; inicia contenido, suma capas gradualmente, acentos claros para los cortes, cierra con resolución cálida. Sin voces.
- Playback file: `public/audio/bg_music.mp3`.
- Cut times: ajustar a los onsets realmente detectados después de generar la cama; conservar runtime total.

## Guion de planos

| Plano | Tiempo | Foco / cambio | Composición | Handoff |
|---|---:|---|---|---|
| 01 | 0–5.10 s | Una arritmia gráfica rompe el silencio; «A VECES, LLEGA TARDE.» | Macro oscuro, línea jade cruzando un monitor clínico; texto enorme a la izquierda. | La cresta del pulso crece hasta ser el borde de una onda. |
| 02 | 5.10–10.21 s | La señal ruidosa se separa de la señal legible; «LEER MEJOR. A TIEMPO.» | Laboratorio fotográfico en pantalla dividida; señal grande y anotación breve. | Una curva dibujada se expande como iris circular. |
| 03 | 10.21–15.32 s | «FILTRADO DE FOURIER» y transformación visual del ruido a un trazo claro. | Campo marfil de laboratorio; un anillo espectral y un gráfico antes/después. | El anillo se convierte en escudo por match-cut geométrico. |
| 04 | 15.32–20.43 s | «PRIVACIDAD, DESDE EL DISEÑO»; datos contenidos dentro de una capa segura. | Paneles oscuros en profundidad, ECG centrado y escudo dibujado. | Las líneas de protección se despliegan como rutas hacia el equipo. |
| 05 | 20.43–25.53 s | Cuatro disciplinas, un proyecto universitario. | Montaje humano de retratos ilustrativos, banda de nombres de disciplinas e instituciones. | Las cuatro bandas convergen en un latido central. |
| 06 | 25.53–30.00 s | Cierre: «MEJOR SALUD» / «Prevención, señales limpias y privacidad clínica.» | Emblema tipográfico centrado, pulso como subrayado, campo marfil. | El pulso se contrae y enlaza exactamente con la cresta inicial. |

**Alineación revisada tras generar la música:** cortes a 5.10 / 10.21 / 15.32 / 20.43 / 25.53 s (pulso de ~94 BPM); el runtime permanece en 30.00 s.

### Plano 01 / 0.00–5.10 s — «A VECES, LLEGA TARDE.»
**Propósito:** abrir con urgencia humana, sin sugerir un desenlace clínico ni dramatizar un caso real.  
**Contenido exacto:** `A VECES,` aparece en 0.45 s; `LLEGA TARDE.` en 1.05 s; permanece hasta 4.2 s. En 3.2 s: `Una emergencia puede pasar inadvertida.`  
**Composición e idea:** fondo petróleo casi negro, detalle recortado de monitor clínico hacia el lado derecho; una línea jade cruza el tercio central. Titular editorial de gran escala a la izquierda, alto contraste, espacio negativo en el centro.  
**Coreografía:** 0.0 línea tenue con ruido; 0.35 un pico súbito; 0.55 línea se desdobla en ecos cortos; 0.8 primera frase entra con máscara vertical; 1.4 segundo renglón golpea y escala a su tamaño de lectura; 2.1 la cámara se acerca al monitor; 3.1 el texto secundario se dibuja bajo la frase; 4.15 la línea sale hacia el borde derecho en un empuje macro, sin cola vacía.  
**Transición:** la cresta derecha continúa como contorno de la señal del laboratorio siguiente; corte en movimiento + escala a macro + cambio de campo.  
**Recursos:** imagen de consulta suministrada; SVG ECG animado con pathLength; tipografías existentes Space Grotesk / Fraunces-like via CSS serif / JetBrains Mono.  
**Sonido:** música instrumental contenida, acento de apertura. Alineación pendiente de onset real.

### Plano 02 / 5.10–10.21 s — «LEER MEJOR. A TIEMPO.»
**Propósito:** introducir la ambición preventiva como proyecto y centrar la lectura de la bioseñal.  
**Contenido exacto:** `LEER MEJOR.` a 5.25 s; `A TIEMPO.` a 6.0 s; etiqueta `BIOSEÑALES · ECG` a 7.0 s. Sin declarar eficacia diagnóstica.  
**Composición e idea:** fotografía del equipo ECG de laboratorio en plano ancho, tratada como vidrio clínico; por encima una señal limpia ocupa casi todo el ancho. Mitad superior foto, mitad inferior campo petróleo; los trazos ruidosos de la imagen se alinean con una forma gráfica propia.  
**Coreografía:** 0.0 el trazo entrante cruza sobre la fotografía; 0.3 la foto se revela en dos paneles desfasados; 0.65 frase primera entra con shear; 1.35 la segunda se fija bajo ella; 2.1 un trazo secundario ruidoso se aproxima y se aparta del principal; 3.15 etiqueta monoespaciada emerge por un pequeño corte; 4.2 el pulso se curva en un círculo y abre un iris hacia el plano siguiente.  
**Transición:** el pulso circular persiste, cambia jade a tinta sobre marfil y se convierte en anillo de análisis; paneles se pliegan en sentidos opuestos.  
**Recursos:** fotografía del laboratorio ya existente, overlays SVG, anillo circular dibujado.  
**Sonido:** cama instrumental; onset cercano al cambio si el track lo ofrece.

### Plano 03 / 10.21–15.32 s — «FILTRADO DE FOURIER»
**Propósito:** explicar con claridad el medio técnico: procesar señales para buscar ECG más limpios.  
**Contenido exacto:** `FILTRADO` a 10.4 s; `DE FOURIER` a 11.05 s; labels `RUIDO` y `SEÑAL PROCESADA` aparecen en 12.25 y 13.35 s.  
**Composición e idea:** fondo marfil; un espectro de barras suaves rodea una línea; a la izquierda una forma irregular, a la derecha la traza ya legible. Una máscara vertical atraviesa y transforma la línea; diagrama conceptual, no datos de paciente.  
**Coreografía:** 0.0 el iris del plano anterior abre el escenario; 0.35 trazos finos del espectro se materializan; 0.7 titular entra en dos golpes grandes; 1.65 fragmentos de ruido recorren el plano; 2.45 máscara circular barre el centro y revela el trazo organizado; 3.0 anotación `RUIDO` se atenúa mientras la nueva línea termina de trazarse; 3.55 label de resultado se fija; 4.35 el anillo pivota y cambia su geometría a un escudo.  
**Transición:** anillo y trazo continúan con el mismo centro; metamorfosis de círculo a escudo + giro corto + oscurecimiento del campo.
**Recursos:** SVG propio de señal conceptual, máscara y espectro; tonos jade, salvia y coral para marcar el umbral, no resultados cuantitativos.  
**Sonido:** cama instrumental con pequeño lift antes del cambio.

### Plano 04 / 15.32–20.43 s — «PRIVACIDAD, DESDE EL DISEÑO»
**Propósito:** dejar claro que ciberseguridad clínica forma parte del objetivo del proyecto.  
**Contenido exacto:** `PRIVACIDAD,` a 15.35 s; `DESDE EL DISEÑO.` a 16.1 s; microcopy `Ciberseguridad clínica` a 17.25 s.  
**Composición e idea:** fondo azul petróleo con un marco-escudo enorme, trazado y no relleno. Un ECG compacto queda protegido en su interior; pistas de datos orbitan el perímetro, nunca salen del marco. Titular alineado a la izquierda en zona superior; microcopy en el borde inferior.  
**Coreografía:** 0.0 el anillo se escuadra como escudo; 0.4 perímetro se traza desde el punto superior; 0.8 primera palabra se desenmascara; 1.55 segunda línea aterriza con un micro-overshoot; 2.45 nodos de datos entran por rutas que se cierran dentro del escudo; 3.25 caption aparece en una sola línea; 4.2 las rutas se separan en cuatro filamentos que abandonan el escudo en direcciones distintas.  
**Transición:** los cuatro filamentos recorren la pantalla y conectan cuatro retratos en la composición siguiente; las placas del escudo se pliegan en mosaico.
**Recursos:** SVG shield, routing lines con path animation; sin datos identificables ni interfaces reales.  
**Sonido:** música mantiene tensión y abre su capa cálida.

### Plano 05 / 20.43–25.53 s — «CUATRO MIRADAS. UN PROYECTO.»
**Propósito:** dar contexto y reconocer las disciplinas reales del equipo sin inventar nombres o biografías.  
**Contenido exacto:** `CUATRO MIRADAS.` a 20.4 s; `UN PROYECTO.` a 21.1 s; `BIOSEÑALES · HARDWARE · ALGORITMOS` a 22.0 s; `PLATAFORMA WEB · CIBERSEGURIDAD` a 22.9 s; línea institucional en 23.65 s: `Ingeniería Mecatrónica · URP  /  Ingeniería de Sistemas · USMP`.  
**Composición e idea:** cuatro retratos ilustrativos en paneles verticales, ordenados como díptico quebrado; los tres primeros se agrupan bajo Mecatrónica / URP, el cuarto bajo Sistemas / USMP. Identificación visual sin nombres.  
**Coreografía:** 0.0 cuatro rutas conectan a cuatro celdas; 0.3 paneles llegan alternando arriba/abajo, sin superponerse; 0.75 titular se abre en espacio negativo central; 1.5 disciplinas entran secuencialmente debajo de los retratos; 2.9 marca pequeña `3 × MECATRÓNICA` y `1 × SISTEMAS` sustituye el listado sin numerología decorativa; 3.65 instituciones se revelan como pie único; 4.4 las líneas convergen al centro y los paneles se repliegan hacia un punto.  
**Transición:** punto central se expande como el corazón geométrico del lockup; convergencia + iris invertido + corte de escala.  
**Recursos:** cuatro retratos genéricos suministrados, explícitamente ilustrativos; no presentarlos como personas reales.  
**Sonido:** cama sube a su punto humano y luminoso, sin voz solicitada.

### Plano 06 / 25.53–30.00 s — «MEJOR SALUD»
**Propósito:** resolver el mensaje del proyecto y cerrar sobre la misma señal que abrió la pieza.  
**Contenido exacto:** `MEJOR SALUD` a 25.45 s; `Prevención, señales limpias y privacidad clínica.` a 26.35 s; nota pequeña a 28.1 s: `Proyecto universitario · metas de desarrollo, no resultados clínicos comprobados.`  
**Composición e idea:** campo marfil limpio, logotipo tipográfico de gran escala y un pulso jade que funciona de subrayado; pequeña línea institucional al pie. Distinto del opener oscuro y fragmentado: aquí hay eje, claridad y síntesis.  
**Coreografía:** 0.0 el punto de convergencia del equipo se expande en un anillo limpio; 0.4 wordmark se revela en dos máscaras opuestas; 1.15 la línea ECG traza debajo del nombre y pulsa una sola vez; 1.55 subtítulo aparece con claridad y sostiene lectura; 3.1 nota metodológica entra en cuerpo pequeño pero legible; 4.35 el trazo empieza a contraerse al pico inicial, reduciendo el campo marfil hasta revelar la misma línea jade contra tinta del comienzo.  
**Transición de loop:** los últimos 0.4 s terminan con el pico en idéntica posición relativa a la apertura; el primer fotograma retoma la línea en respiración tenue, sin campo vacío ni fundido negro.
**Recursos:** tipografía del proyecto en texto (no hay logo oficial suministrado), ECG SVG.
**Sonido:** resolución armónica sin cola; último acento junto al loop handoff.

## Revisión de variedad
Los planos alternan macro oscuro, fotografía panorámica, diagrama editorial marfil, escudo geométrico, mosaico humano y lockup luminoso. Cambian escala, fondo, medio y mecánica dominante en cada corte. La línea ECG es el carrier común; cada shot aporta acción posterior a la entrada y prepara el siguiente. Las metas se narran como aspiraciones del proyecto, no como eficacia o resultados clínicos.
