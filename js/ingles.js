// ATLAS ALMERÍA · js/ingles.js
// Interfaz en inglés (ATL-02, primera fase): mandos, indicadores, mapas, leyendas, rankings, series, fichas e informes. Siguen en español las
// notas largas de cálculo, el Método completo y las fuentes, que llevan lang="es". js/carga.js lo carga solo en inglés, antes de pintar;
// js/idioma.js lo enciende y lo apaga.
// Los demás scripts escriben en español y no saben nada de esto: aquí se traduce lo que ya está en la página, texto a texto, con un vigilante.
// Un texto sin traducción se queda entero en español; nunca sale a medias.
// Cómo se busca un texto: los nombres de lugar se cambian por «@» (con su código, su distrito o su entidad), los meses por «MES» y las cifras
// por «#», y lo que queda se mira en TXT («español=>inglés», con los signos en el mismo orden; «#~» gasta una cifra que en inglés no se
// escribe). Si no está, se prueban las reglas (REG) y después, frase a frase. Si a la traducción le falta o le sobra un signo, no se usa. Para ver lo que falta: INGLES.faltan() en la consola, o pruebas/navegador/ingles.mjs.
// Las cifras ya llegan con formato inglés: lo pone nf (js/carga.js).
const INGLES=(()=>{
const TXT=`
habitantes=>inhabitants
Habitantes=>Inhabitants
# habitantes=># inhabitants
personas=>people
población=>population
Puesto=>Rank
Puestos=>Ranks
Valor=>Value
Unidad=>Unit
Unidades=>Units
Año=>Year
Periodo=>Period
Indicador=>Indicator
Fuente=>Source
Datos=>Data
Cambio=>Change
Código=>Code
Nombre=>Name
Niveles=>Levels
Barrios=>Neighbourhoods
Elecciones=>Elections
Fuentes=>Sources
Método=>Method
Glosario=>Glossary
Zona=>Area
Grupo=>Group
Umbral=>Threshold
Sexo=>Sex
Edad=>Age
Total=>Total
Todas=>All
Todos=>All
Hombres=>Men
Mujeres=>Women
Media=>Medium
Leve=>Slight
Crítica=>Critical
Nivel crítica=>Critical level
Nivel media=>Medium level
Nivel leve=>Slight level
Catálogo=>Catalogue
Dimensiones=>Dimensions
Fondo=>Background
Comparar=>Compare
Copiar=>Copy
Quitar=>Remove
Aplicar=>Apply
Imprimir=>Print
Copiar enlace=>Copy link
Copiar tabla=>Copy table
Copiar resultados=>Copy results
Descargar CSV=>Download CSV
Descargar mapa (JPG)=>Download map (JPG)
Ver como imagen=>View as image
Ver como tabla=>View as table
# a #=># to #
# y #=># and #
MES # a MES #=>MES # to MES #
MES #=>MES #
MES # y MES #=>MES # and MES #
Generales #=>General election #
Generales MES #=>General election MES #
# años=># years
# veces=># times
# km²=># km²
# hab.=># inhab.
# hab./km²=># inhab./km²
# · # hab.=># · # inhab.
hab./km², sobre esa superficie=>inhab./km², over that area
Densidad #=>Density #
Población #=>Population #
Superficie=>Area
Información básica=>Basic information
Secciones censales=>Census tracts
Municipios=>Municipalities
Pertenece a # unidades=>Belongs to # units
Pertenece a # unidad y notas=>Belongs to # unit, and notes
Pertenece a # unidades y notas=>Belongs to # units, and notes
la de sus secciones enteras, que pueden incluir suelo rústico o barrios de fuera de la zona=>that of its whole census tracts, which may include rural land or neighbourhoods outside the area
la de sus secciones enteras, que pueden incluir monte, puerto, rambla o suelo rústico=>that of its whole census tracts, which may include hills, harbour, dry riverbeds or rural land
Reconstrucción propia: la zona se nombra por sus barrios; secciones del barrio o barrios del atlas con ese nombre (asignación del nivel barrio, regla de superficie).=>Own reconstruction: the area is named after its neighbourhoods; census tracts of the neighbourhood or neighbourhoods of the atlas with that name (assignment of the neighbourhood level, area rule).
Solo #=>Only #
# viviendas=># dwellings
Unidad territorial y bloque=>Territorial unit and block
Unidad territorial=>Territorial unit
Unidad: nombre o código=>Unit: name or code
Mostrar todas las unidades=>Show all units
Cerrar la lista de unidades=>Close the list of units
Buscar la sección de una calle=>Find the census tract of a street
Grupos de bloques=>Groups of blocks
División administrativa y censal (INE)=>Administrative and census division (INE)
Otras divisiones territoriales=>Other territorial divisions
Otras divisiones=>Other divisions
Ámbitos territoriales=>Territorial levels
Ámbito=>Level
Provincia=>Province
Municipio=>Municipality
Sección=>Tract
Distrito=>District
Comarca=>Comarca
Arciprestazgo=>Deanery
Área=>Area
Zona básica=>Basic zone
Zona de la capital=>City area
Partido judicial=>Judicial district
Distrito sanitario=>Health district
Zona de salud=>Health zone
Barrio=>Neighbourhood
Zona ERACIS=>ERACIS area
Sección censal=>Census tract
Distrito censal=>Census district
Área de servicios sociales=>Social services area
Zona básica de servicios sociales=>Basic social services zone
Zona de la capital (servicios sociales)=>City area (social services)
Distrito de atención primaria=>Primary care district
Zona básica de salud=>Basic health zone
Barrio de la capital=>City neighbourhood
Zona desfavorecida (ERACIS)=>Disadvantaged area (ERACIS)
Su municipio=>Its municipality
Su distrito=>Its district
Su comarca=>Its comarca
Su arciprestazgo=>Its deanery
Su área=>Its area
Su zona básica=>Its basic zone
Su zona de la capital=>Its city area
Su partido judicial=>Its judicial district
Su distrito sanitario=>Its health district
Su zona de salud=>Its health zone
Su barrio=>Its neighbourhood
Su zona ERACIS=>Its ERACIS area
Es la provincia=>It is the province
Atlas=>Atlas
Censo=>Census
Padrón=>Padrón
Atlas, #=>Atlas, #
Censo, #=>Census, #
Atlas, # y #=>Atlas, # and #
Atlas de renta (ADRH)=>Income Atlas (ADRH)
Atlas (ADRH)=>Atlas (ADRH)
Censo Anual de Población=>Annual Population Census
Censo de Población y Viviendas #=>Population and Housing Census #
Padrón continuo=>Municipal register (Padrón continuo)
IECA, EPABRA=>IECA, EPABRA
IECA, SIMA=>IECA, SIMA
INE, viviendas turísticas=>INE, tourist dwellings
Vivienda turística (INE)=>Tourist dwellings (INE)
Viviendas turísticas (INE)=>Tourist dwellings (INE)
Ministerio del Interior=>Ministry of the Interior
SIMA, explotación del Censo Anual de Población=>SIMA, based on the Annual Population Census
Índice de Precios de Vivienda en Alquiler (INE)=>Housing Rental Price Index (INE)
Agregado propio=>Own aggregate
agregado propio=>own aggregate
suma de secciones=>sum of census tracts
Suma de secciones=>Sum of census tracts
No se agrega=>Not aggregated
No se agrega en este ámbito=>Not aggregated at this level
No procede=>Not applicable
No calculable=>Not calculable
Base pequeña=>Small base
Secreto estadístico=>Statistical confidentiality
Contornos corregidos=>Corrected outlines
Contorno corregido=>Corrected outline
Vivienda turística=>Tourist dwelling
Zona a medida=>Custom area
Oculto=>Hidden
Cota=>Bound
Sin dato=>No data
sin dato=>no data
oculto (secreto)=>hidden (confidentiality)
oculto: no se ordena=>hidden: not ranked
Oculto por secreto estadístico=>Hidden by statistical confidentiality
falacia ecológica=>ecological fallacy
Falacia ecológica=>Ecological fallacy
efecto de la unidad espacial=>effect of the spatial unit
Efecto de la unidad espacial=>Effect of the spatial unit
Agregado sin valor por cobertura=>Aggregate with no value, for lack of coverage
Agregado sin valor: cubriría menos del # % de la población=>Aggregate with no value: it would cover less than # % of the population
@: oculto por secreto estadístico=>@: hidden by statistical confidentiality
@: sin dato en el fichero=>@: no data in the file
@: sin valor: la fuente no la publica=>@: no value: the source does not publish it
@: sin valor: ningún inmueble de este tipo en la fuente=>@: no value: no property of this type in the source
@: no calculable: sin población de # a # años=>@: not calculable: no population aged # to #
No calculable: sin población de # a # años=>Not calculable: no population aged # to #
No calculable: faltan las viviendas del Censo de # por sección, que son su denominador: el INE solo las da en una consulta manual y no están cargadas=>Not calculable: the dwellings of the # Census by census tract, its denominator, are missing: the INE only gives them through a manual query and they are not loaded
@: ≤ #, cota del INE fuera de la ordenación por cambio de régimen: alguna cota de este indicador, ámbito y año cae dentro del intervalo de los valores publicados=>@: ≤ #, INE bound left out of the ranking: some bound of this indicator, level and year falls within the range of the published values
@: ≥ #, cota del INE fuera de la ordenación por cambio de régimen: alguna cota de este indicador, ámbito y año cae dentro del intervalo de los valores publicados=>@: ≥ #, INE bound left out of the ranking: some bound of this indicator, level and year falls within the range of the published values
Fuera de la ordenación (#)=>Left out of the ranking (#)
Ordenación completa (#)=>Full ranking (#)
Las # más altas y las # más bajas=>The # highest and the # lowest
Las # más altas y las # más bajas, con el empate completo=>The # highest and the # lowest, with the whole tie
Ver las #=>See all #
, empate de # unidades con el mismo valor,=>, tie between # units with the same value,
, empate de # unidades en el extremo,=>, tie between # units at the end of the ranking,
, base pequeña,=>, small base,
# habitantes o más=># inhabitants or more
# inmuebles o más=># properties or more
# electores o más=># voters or more
Sin mínimo=>No minimum
Población mínima en el ranking=>Minimum population in the ranking
Inmuebles mínimos en el ranking=>Minimum number of properties in the ranking
Electores mínimos en el ranking=>Minimum number of voters in the ranking
Sin fondo=>No background
Satélite Sentinel-#=>Sentinel-# satellite
Ortofoto PNOA=>PNOA aerial photograph
Opacidad del mapa:=>Map opacity:
Zoom in=>Zoom in
Zoom out=>Zoom out
Mapa del indicador; «Ver como tabla», bajo la leyenda, ofrece las mismas unidades en texto=>Map of the indicator; “View as table”, below the legend, offers the same units as text
Para acercar con la rueda, mantén pulsada Ctrl (⌘ en Mac); los botones + y − funcionan siempre.=>To zoom with the wheel, hold down Ctrl (⌘ on Mac); the + and − buttons always work.
Cada color resume un área entera, no a cada persona que vive en ella.=>Each colour sums up a whole area, not each person who lives in it.
En otro nivel, el mapa cambia.=>At another level, the map changes.
El mar y el terreno comparten el fondo neutro: la página no tiene el contorno de las provincias vecinas.=>Sea and land share the neutral background: the page does not have the outline of the neighbouring provinces.
Unidades dibujadas=>Units drawn
# unidades, las mismas del mapa=># units, the same as on the map
Tramos=>Classes
Tramos: quintiles=>Classes: quintiles
Tramos: cuantiles=>Classes: quantiles
Quintiles (por defecto)=>Quintiles (default)
Cuantiles=>Quantiles
Cortes naturales (Jenks)=>Natural breaks (Jenks)
Intervalos iguales=>Equal intervals
Media ± # desviación típica=>Mean ± # standard deviation
Cortes manuales=>Manual breaks
Quintiles del año elegido=>Quintiles of the chosen year
Quintiles del periodo elegido=>Quintiles of the chosen period
Tramos fijos #-# para comparar años=>Fixed classes #-# to compare years
Tramos fijos MES #-MES # para comparar periodos=>Fixed classes MES #-MES # to compare periods
# % a < # %=># % to < # %
# % a # %=># % to # %
# € a < # €=># € to < # €
# € a # €=># € to # €
# a < #=># to < #
# veces a < # veces=># to < # times
# veces a # veces=># to # times
Menos de # €=>Less than # €
Menos de # %=>Less than # %
Menos de #=>Less than #
# o más=># or more
# % o más=># % or more
# € o más=># € or more
Cota inferior del INE (≤), fuera de tramos=>INE lower bound (≤), outside the classes
Cota superior del INE (≥), fuera de tramos=>INE upper bound (≥), outside the classes
Con trama: # de ellas tienen cota del INE (≤) y están con certeza en esta clase=>Hatched: # of them have an INE bound (≤) and are, with certainty, in this class
Con trama: # de ellas tiene cota del INE (≤) y está con certeza en esta clase=>Hatched: # of them has an INE bound (≤) and is, with certainty, in this class
Con trama: # de ellas tienen cota del INE (≥) y están con certeza en esta clase=>Hatched: # of them have an INE bound (≥) and are, with certainty, in this class
Con trama: # de ellas tiene cota del INE (≥) y está con certeza en esta clase=>Hatched: # of them has an INE bound (≥) and is, with certainty, in this class
Con trama: # de ellas tienen cota del agregado (≤) y están con certeza en esta clase=>Hatched: # of them have an aggregate bound (≤) and are, with certainty, in this class
Con valor: # de # (# %).=>With a value: # of # (# %).
Un recuento absoluto no se pinta en coropleta: el mapa muestra la densidad. El ranking sí ordena la población.=>An absolute count is not drawn as a choropleth: the map shows the density. The ranking does order the population.
Contorno de la unidad elegida sobre los límites municipales y comarcales. Pulsa una unidad para elegirla.=>Outline of the chosen unit over the boundaries of municipalities and comarcas. Press a unit to choose it.
Mapa de situación de @=>Location map of @
Dónde está @=>Where @ is
@: datos titulares=>@: headline data
Cada indicador abre su bloque.=>Each indicator opens its block.
Diferencia=>Difference
+# puntos=>+# points
−# puntos=>−# points
# puntos=># points
+# años=>+# years
−# años=>−# years
+# %=>+# %
−# %=>−# %
# % de la provincia=># % of the province
# % del municipio=># % of the municipality
# (# % del municipio)=># (# % of municipality)
menos del # % de la provincia=>less than # % of the province
+# puntos (desde #)=>+# points (since #)
−# puntos (desde #)=>−# points (since #)
+# % (desde #)=>+# % (since #)
−# % (desde #)=>−# % (since #)
+# años (desde #)=>+# years (since #)
−# años (desde #)=>−# years (since #)
Comparar con otra unidad=>Compare with another unit
Otra unidad, de cualquier nivel=>Another unit, of any level
Comparar con @=>Compare with @
Cualquier unidad de cualquier nivel; su línea se dibuja en morado y entra en la tabla de datos. Solo se comparan valores publicados del mismo indicador.=>Any unit of any level; its line is drawn in purple and it joins the data table. Only published values of the same indicator are compared.
Por ejemplo, una sección con un municipio. Es la misma unidad que la Evolución dibuja en morado, y la dirección de la página la guarda.=>For example, a census tract with a municipality. It is the same unit that the series chart draws in purple, and the page address stores it.
Tabla de la comparación, desplazable=>Comparison table, scrollable
Diferencia o peso=>Difference or share
No se compara: @ tiene valor oculto por secreto estadístico=>Not compared: the value of @ is hidden by statistical confidentiality
No se compara: @ tiene cota inferior=>Not compared: @ has a lower bound
No se compara: @ tiene cota superior=>Not compared: @ has an upper bound
Sin dato en ninguno de los dos ámbitos=>No data at either level
Peso en la provincia: # % y # %=>Share of the province: # % and # %
# indicadores: # con diferencia y # recuento con su peso.=># indicators: # with a difference and # count with its share.
# indicadores: # con diferencia, # recuento con su peso y # sin restar por cota, oculto o sin dato.=># indicators: # with a difference, # count with its share and # not subtracted because of a bound, a hidden value or no data.
Valores de @ y de las unidades que la contienen=>Values of @ and of the units that contain it
Ver # ámbitos más=>See # more levels
El motivo, en «Cómo se calcula»=>The reason is under “How it is calculated”
@: +# puntos respecto a este valor=>@: +# points from this value
@: −# puntos respecto a este valor=>@: −# points from this value
@: +# % respecto a este valor=>@: +# % from this value
@: −# % respecto a este valor=>@: −# % from this value
@: +# años respecto a este valor=>@: +# years from this value
@: −# años respecto a este valor=>@: −# years from this value
@: +# respecto a este valor=>@: +# from this value
@: −# respecto a este valor=>@: −# from this value
@: igual que este valor=>@: the same as this value
@: # % de la población=>@: # % of the population
Cubre el # % de la población (sin @)=>Covers # % of the population (without @)
Cubre el # % de la población (sin @, @)=>Covers # % of the population (without @, @)
Cubre el # % de la población (sin # municipios)=>Covers # % of the population (without # municipalities)
Cubre el # % de la población (sin # secciones)=>Covers # % of the population (without # census tracts)
Cubre el # % de la población del grupo (sin # municipios)=>Covers # % of the population of the group (without # municipalities)
Cubre el # % de la población del grupo (sin @)=>Covers # % of the population of the group (without @)
Sin @=>Without @
Sin @, @=>Without @, @
Sin @, @, @=>Without @, @, @
Mismo territorio y valor que @: no se compara=>Same territory and value as @: not compared
Base pequeña: # habitantes (menos de #)=>Small base: # inhabitants (fewer than #)
Evolución=>Series
Evolución, # a #=>Series, # to #
Evolución, MES # a MES #=>Series, MES # to MES #
Tabla de datos del gráfico=>Data table of the chart
Valores publicados por el INE o agregados propios a partir de ellos. Círculo hueco: cota (≤ o ≥), sin unir a la línea; en blanco, los años ocultos o sin dato.=>Values published by the INE or own aggregates built from them. Hollow circle: bound (≤ or ≥), not joined to the line; blank, the years that are hidden or have no data.
Sin serie de varios años para esta unidad e indicador: algunos indicadores solo se publican o se ofrecen para un año, y en algunos años un agregado propio no llega al # % de la población cubierta.=>No series of several years for this unit and indicator: some indicators are only published or offered for one year, and in some years an own aggregate does not reach # % of the population covered.
Serie robusta.=>Robust series.
La serie cruza un cambio de contorno.=>The series crosses a change of outline.
Tramo que cruza un cambio de contorno=>Stretch that crosses a change of outline
@ tiene el mismo contorno en los seccionados de # a # con los que casan los años de esta serie, y en todos los de # a #: sus valores se refieren al mismo territorio.=>@ has the same outline in the census tract maps of # to # that match the years of this series, and in all those of # to #: its values refer to the same territory.
@: otra escala, no se dibuja (# en #)=>@: different scale, not drawn (# in #)
@: no se agrega=>@: not aggregated
@; acotada de # a #=>@; bounded from # to #
@; sin dato de # a #=>@; no data from # to #
@: sin valores publicados: acotada de # a #=>@: no published values: bounded from # to #
@: sin valores publicados: oculta de # a #=>@: no published values: hidden from # to #
@: sin valores publicados: sin dato en #=>@: no published values: no data in #
Pirámide de población, #=>Population pyramid, #
Hombres, De # a # años: # (# %); provincia # %=>Men, aged # to #: # (# %); province # %
Mujeres, De # a # años: # (# %); provincia # %=>Women, aged # to #: # (# %); province # %
Hombres, De # a # años: # (# %)=>Men, aged # to #: # (# %)
Mujeres, De # a # años: # (# %)=>Women, aged # to #: # (# %)
Hombres, # y más años: # (# %); provincia # %=>Men, aged # and over: # (# %); province # %
Mujeres, # y más años: # (# %); provincia # %=>Women, aged # and over: # (# %); province # %
Hombres, # y más años: # (# %)=>Men, aged # and over: # (# %)
Mujeres, # y más años: # (# %)=>Women, aged # and over: # (# %)
Hombres # %, mujeres # %.=>Men # %, women # %.
Pirámide de población de @ en #, en porcentaje; hombres a la izquierda, mujeres a la derecha, con el contorno de la provincia=>Population pyramid of @ in #, in percentages; men on the left, women on the right, with the outline of the province
Pirámide de población de @ en #, en porcentaje; hombres a la izquierda, mujeres a la derecha=>Population pyramid of @ in #, in percentages; men on the left, women on the right
Padrón continuo, tabla #, a # MES. Población total: # personas. Cada barra es el porcentaje de la población de @ en ese grupo de edad; el contorno, el de la provincia el mismo año.=>Municipal register (Padrón continuo), table #, on # MES. Total population: # people. Each bar is the percentage of the population of @ in that age group; the outline, that of the province in the same year.
Censo Anual de Población, tabla #, a # MES. Población total: # personas. Cada barra es el porcentaje de la población de @ en ese grupo de edad; el contorno, el de la provincia el mismo año.=>Annual Population Census, table #, on # MES. Total population: # people. Each bar is the percentage of the population of @ in that age group; the outline, that of the province in the same year.
Padrón continuo, tabla #, a # MES. Población total: # personas. Cada barra es el porcentaje de la población de @ en ese grupo de edad.=>Municipal register (Padrón continuo), table #, on # MES. Total population: # people. Each bar is the percentage of the population of @ in that age group.
Censo Anual de Población, tabla #, a # MES. Población total: # personas. Cada barra es el porcentaje de la población de @ en ese grupo de edad.=>Annual Population Census, table #, on # MES. Total population: # people. Each bar is the percentage of the population of @ in that age group.
Nacionalidades extranjeras, #=>Foreign nationalities, #
Otros países de Europa=>Other countries of Europe
Otros países de América=>Other countries of America
Otros países de África=>Other countries of Africa
Otros países de Asia=>Other countries of Asia
Otros países=>Other countries
Unión Europea=>European Union
América del Sur=>South America
Padrón, tabla #. # personas de nacionalidad extranjera, # % de la población. Países tal como los publica el INE; «Otros países» es el resto de cada continente. Desde # el Censo da menos países por separado.=>Padrón, table #. # people of foreign nationality, # % of the population. Countries as published by the INE; “Other countries” is the rest of each continent. Since # the Census gives fewer countries separately.
Censo, tabla #. # personas de nacionalidad extranjera, # % de la población. Grupos tal como los publica el INE.=>Census, table #. # people of foreign nationality, # % of the population. Groups as published by the INE.
Nacionalidad=>Nationality
Desglose=>Breakdown
Nacionalidad española=>Spanish nationality
Nacionalidad extranjera=>Foreign nationality
De # a # años=>Aged # to #
Nivel de renta=>Income level
Composición=>Composition
Tamaño y tipo de hogar=>Household size and type
Estado civil (# y más años)=>Marital status (aged # and over)
Residencia anterior=>Previous residence
Vivienda colectiva=>Flats
Vivienda unifamiliar=>Houses
Evolución del precio (INE)=>Price trend (INE)
Porcentaje por país=>Percentage by country
Disimilitud por país=>Dissimilarity by country
Aislamiento por país=>Isolation by country
Localización por país=>Location quotient by country
Padrón #-# por país=>Padrón #-# by country
Señales del V informe=>Signs of the 5th report
Origen y brechas=>Origin and gaps
Uso y tenencia=>Use and tenure
Superficie y edificio=>Size and building
Hogares=>Households
Empleo=>Employment
Umbrales fijos=>Fixed thresholds
Umbrales relativos=>Relative thresholds
Informe de la sección: @=>Report on the census tract: @
Informe del barrio: @=>Report on the neighbourhood: @
Informe de la zona ERACIS: @=>Report on the ERACIS area: @
Tabla del informe, desplazable=>Report table, scrollable
@: valores del último año con dato de cada indicador.=>@: values of the last year with data for each indicator.
Donde más se aparta de las demás secciones de la provincia.=>Where it differs most from the other census tracts of the province.
Donde más se aparta de los demás barrios.=>Where it differs most from the other neighbourhoods.
Donde más se aparta de las demás zonas.=>Where it differs most from the other areas.
Trayectoria de sus # secciones=>Trajectory of its # census tracts
Puesto entre las secciones=>Rank among the census tracts
Puesto entre los barrios=>Rank among the neighbourhoods
Puesto entre las zonas=>Rank among the areas
# de #=># of #
#–# de #=>#–# of #
# de # en la provincia=># of # in the province
#–# de # en la provincia=>#–# of # in the province
# de # en el municipio; # de # en la provincia=># of # in the municipality; # of # in the province
# de # en el municipio; #–# de # en la provincia=># of # in the municipality; #–# of # in the province
#–# de # en el municipio; # de # en la provincia=>#–# of # in the municipality; # of # in the province
#–# de # en el municipio; #–# de # en la provincia=>#–# of # in the municipality; #–# of # in the province
Último año disponible de cada indicador en este ámbito.=>Last year available for each indicator at this level.
Diferencia con la provincia: para porcentajes, en puntos; para la población, la parte de la provincia; para el resto, en porcentaje; solo entre valores publicados de la misma fuente.=>Difference from the province: for percentages, in points; for the population, its share of the province; for the rest, in percentage; only between published values of the same source.
Cómo se calcula=>How it is calculated (in Spanish)
Elige un indicador…=>Choose an indicator…
Buscar unidades que cumplen condiciones=>Find units that meet conditions
Condiciones de la búsqueda=>Search conditions
Limitar a una parte de la provincia=>Limit to a part of the province
Combinar las condiciones=>Combine the conditions
Que se cumplan todas (y)=>All must be met (and)
Que se cumpla alguna (o)=>Any must be met (or)
Condición #=>Condition #
Operador=>Operator
al menos (≥)=>at least (≥)
como mucho (≤)=>at most (≤)
más de (>)=>more than (>)
menos de (<)=>less than (<)
igual a (=)=>equal to (=)
entre (ambos incluidos)=>between (both included)
Quitar la condición #=>Remove condition #
Añadir una condición=>Add a condition
Resultado de la búsqueda=>Search result
# de # municipios en el ámbito (sin condiciones aplicadas).=># of # municipalities at this level (no conditions applied).
Barrios vulnerables=>Vulnerable neighbourhoods
Barrios de inmigración=>Immigrant neighbourhoods
Barrios vulnerables del Ministerio, #: capa histórica=>Vulnerable neighbourhoods of the Ministry, #: historical layer
Mapa de las áreas vulnerables de #; la tabla ofrece los mismos datos en texto=>Map of the vulnerable areas of #; the table offers the same data as text
Tabla de las áreas del catálogo=>Table of the areas of the catalogue
Área estadística nueva de #=>New statistical area of #
Barrios con nombre=>Named neighbourhoods
Mapa y callejero=>Map and street directory
Entidad singular (nombre)=>Population entity (name)
Sin cifra de la zona en la fuente=>No figure for the area in the source
la zona se nombra por sus barrios; secciones del barrio o barrios del atlas con ese nombre (asignación del nivel barrio, regla de superficie)=>the area is named after its neighbourhoods; census tracts of the neighbourhood or neighbourhoods of the atlas with that name (assignment of the neighbourhood level, area rule)
Detalle en «Cómo se calcula».=>Details under “How it is calculated”.
Visitas:=>Visits:
Tramos fijos #-#, para comparar años=>Fixed classes #-#, to compare years
Tramos fijos MES #-MES #, para comparar periodos=>Fixed classes MES #-MES #, to compare periods
@ tiene el mismo contorno en los seccionados de # a #, con los que casan los años de esta serie, y en todos los de # a #: sus valores se refieren al mismo territorio.=>@ has the same outline in the census tract maps of # to #, which match the years of this series, and in all those of # to #: its values refer to the same territory.
Padrón, tabla #. # personas de nacionalidad extranjera, # % de la población. Países tal como los publica el INE; «Otros países» es el resto de cada continente. Desde #, el Censo da menos países por separado.=>Padrón, table #. # people of foreign nationality, # % of the population. Countries as published by the INE; “Other countries” is the rest of each continent. Since #, the Census gives fewer countries separately.
Niveles: # secciones, # distritos, # municipios, # zonas de la capital, # zonas ERACIS, # barrios, # zonas de salud, # zonas básicas, # distritos sanitarios, # partidos judiciales, # áreas, # arciprestazgos, # comarcas y la provincia (seccionado de #).=>Levels: # census tracts, # districts, # municipalities, # city areas, # ERACIS areas, # neighbourhoods, # health zones, # basic zones, # health districts, # judicial districts, # areas, # deaneries, # comarcas and the province (census tract map of #).
@: ≤ # €, cota del agregado fuera de la ordenación por cambio de régimen: alguna cota de este indicador, ámbito y año cae dentro del intervalo de los valores publicados=>@: ≤ # €, aggregate bound left out of the ranking: some bound of this indicator, level and year falls within the range of the published values
no procede: hasta # el Padrón da un solo municipio, @, del que @ se segregó ese año: sus secciones de entonces no siguen el límite actual=>not applicable: until # the Padrón gives a single municipality, @, from which @ split off that year: its census tracts of that time do not follow the present boundary
@: no calculable: el INE no conoce el dato de más del # % de los casos de la unidad: umbral propio de fiabilidad=>@: not calculable: the INE does not know the value of more than # % of the cases in the unit: own reliability threshold
El tramo de la línea que lo cruza va en trazo discontinuo (de puntos, si la línea ya es discontinua) y una línea vertical de puntos marca el año: el valor de después no se refiere exactamente al mismo territorio que el de antes.=>The stretch of the line that crosses it is dashed (dotted, if the line is already dashed) and a dotted vertical line marks the year: the value after it does not refer to exactly the same territory as the one before.
Hasta MES # el INE divide por las viviendas del Censo de # y desde MES # por las del Censo de #: el porcentaje de antes no se compara con el de después.=>Until MES # the INE divides by the dwellings of the # Census and from MES # by those of the # Census: the percentage before is not compared with the one after.
MES #: hasta MES # el INE divide por las viviendas del Censo de # y desde MES # por las del Censo de #: el porcentaje de antes no se compara con el de después=>MES #: until MES # the INE divides by the dwellings of the # Census and from MES # by those of the # Census: the percentage before is not compared with the one after
Solo se comparan valores publicados por el INE para cada nivel o agregados propios a partir de ellos, del mismo indicador, periodo y tabla.=>Only values published by the INE for each level, or own aggregates built from them, are compared, of the same indicator, period and table.
Una cota («≤» o «≥») o un valor oculto no se resta.=>A bound (“≤” or “≥”) or a hidden value is not subtracted.
El cambio solo se da entre años con valor publicado de la misma tabla; el contorno de la sección puede haber cambiado entre esos años, así que para una evolución robusta conviene mirar el distrito o el municipio.=>The change is only given between years with a published value in the same table; the outline of the census tract may have changed between those years, so for a robust series it is better to look at the district or the municipality.
Censo de Población y Viviendas #, a # MES #, consulta a medida.=>Population and Housing Census #, on # MES #, custom query.
(índice propio, bloque Trayectoria): sin índice: la sección no tiene valores publicados suficientes en las dos ventanas (las cotas no entran).=>(own index, Trajectory block): no index: the census tract does not have enough published values in the two windows (bounds do not enter).
Con cota=>With a bound
Ver menos ámbitos=>See fewer levels
Ver # ámbito más=>See # more level
Fuera de la ordenación: # unidad, con su motivo debajo.=>Left out of the ranking: # unit, with the reason below.
Fuera de la ordenación: # unidades, con su motivo debajo.=>Left out of the ranking: # units, with the reason below.
Habitantes: población del Atlas de #=>Inhabitants: Atlas population of #
Habitantes: población del Censo de #=>Inhabitants: Census population of #
Habitantes: población del Padrón de #=>Inhabitants: Padrón population of #
# unidades tienen menos de # habitantes, base pequeña (*): su valor puede cambiar mucho de un año a otro.=># units have fewer than # inhabitants, a small base (*): their value can change a lot from one year to the next.
# unidad tiene menos de # habitantes, base pequeña (*): su valor puede cambiar mucho de un año a otro.=># unit has fewer than # inhabitants, a small base (*): its value can change a lot from one year to the next.
@ ocupa el puesto # de #=>@ ranks # of #
@ comparte los puestos #–# de # con otra unidad con el mismo valor publicado.=>@ shares ranks #–# of # with another unit with the same published value.
@ comparte los puestos #–# de # con otras # unidades con el mismo valor publicado.=>@ shares ranks #–# of # with # other units with the same published value.
@ comparte los puestos #–# de # con otra unidad acotada por el INE: su orden entre ellas no se conoce.=>@ shares ranks #–# of # with another unit bounded by the INE: the order among them is not known.
@ comparte los puestos #–# de # con otras # unidades acotadas por el INE: su orden entre ellas no se conoce.=>@ shares ranks #–# of # with # other units bounded by the INE: the order among them is not known.
@ comparte los puestos #–# de # con otras # unidades acotadas por el INE y # unidades con el valor publicado igual al borde: su orden entre ellas no se conoce.=>@ shares ranks #–# of # with # other units bounded by the INE and # units whose published value equals the limit: the order among them is not known.
población ocupada=>employed population
Tasa de actividad registrada=>Registered activity rate
Tasa de empleo registrado=>Registered employment rate
Tasa de desempleo registrado=>Registered unemployment rate
Tasa de desempleo registrado de larga duración=>Registered long-term unemployment rate
Parados registrados de larga duración=>Long-term registered unemployed
Pensionistas de jubilación con pensión inferior al # % de la mediana=>Retirement pensioners with a pension below # % of the median
Índice de cobertura de las pensiones contributivas en los mayores=>Coverage rate of contributory pensions among older people
Afiliados a la Seguridad Social por cada # pensionistas=>Social Security contributors per # pensioners
Mediana del importe bruto de las pensiones contributivas=>Median gross amount of contributory pensions
Población en hogares unipersonales=>Population in one-person households
Edad mediana de la población=>Median age of the population
Índice de ancianidad (# y más por # de # y más)=>Old-age index (aged # and over per # aged # and over)
Densidad nocturna sobre superficie habitada=>Night-time density over the inhabited area
Población con estudios superiores=>Population with higher education
Índice de feminización de la población con estudios superiores=>Women per man among the population with higher education
Renta mensual mediana por m², vivienda colectiva=>Median monthly rent per m², flats
Renta mensual mediana, vivienda colectiva=>Median monthly rent, flats
Superficie mediana de la vivienda alquilada, vivienda colectiva=>Median floor area of rented dwellings, flats
Viviendas en alquiler (base de los indicadores), vivienda colectiva=>Rented dwellings (base of the indicators), flats
Renta mensual mediana por m², vivienda unifamiliar=>Median monthly rent per m², houses
Renta mensual mediana, vivienda unifamiliar=>Median monthly rent, houses
Superficie mediana de la vivienda alquilada, vivienda unifamiliar=>Median floor area of rented dwellings, houses
Viviendas en alquiler (base de los indicadores), vivienda unifamiliar=>Rented dwellings (base of the indicators), houses
Índice de precios de la vivienda en alquiler=>Housing rental price index
Variación anual del índice de precios de la vivienda en alquiler=>Annual change in the housing rental price index
Población nacida en el mismo municipio en que reside=>Population born in the municipality where they live
Población nacida en otro municipio de la provincia=>Population born in another municipality of the province
Población nacida en otra provincia de Andalucía=>Population born in another province of Andalusia
Población nacida en otra comunidad autónoma=>Population born in another region of Spain
Grado de urbanización, nivel # (clasificación propia)=>Degree of urbanisation, level # (own classification)
Población en celdas de centro urbano=>Population in urban centre cells
Población en celdas de agrupación urbana=>Population in urban cluster cells
Población en celdas rurales=>Population in rural cells
Grado de urbanización del municipio, nivel #=>Degree of urbanisation of the municipality, level #
Establecimientos de personas jurídicas=>Establishments of legal entities
Establecimientos por # habitantes=>Establishments per # inhabitants
Establecimientos con # o más asalariados=>Establishments with # or more employees
Viviendas no principales=>Non-main dwellings
Viviendas principales en propiedad=>Owner-occupied main dwellings
Viviendas principales en alquiler=>Rented main dwellings
Viviendas principales en otro régimen de tenencia=>Main dwellings under another type of tenure
Viviendas de hasta # m²=>Dwellings of up to # m²
Viviendas de más de # m²=>Dwellings of more than # m²
Viviendas principales con menos de # m² por ocupante=>Main dwellings with less than # m² per occupant
Viviendas unifamiliares=>Single-family houses
Viviendas construidas antes de #=>Dwellings built before #
Viviendas construidas desde #=>Dwellings built since #
Hogares de cinco o más personas=>Households of five or more people
Hogares de una persona sola de # y más años=>Households of one person aged # and over
Hogares de un solo progenitor con hijos menores de # años=>Lone-parent households with children under #
Hogares de una pareja con hijos menores de # años=>Couple households with children under #
Hogares de una pareja sin hijos=>Couple households with no children
Personas solteras=>Single people
Personas casadas=>Married people
Personas viudas=>Widowed people
Personas separadas o divorciadas=>Separated or divorced people
Residentes que diez años antes vivían en otro municipio de España=>Residents who ten years earlier lived in another municipality of Spain
Residentes que diez años antes vivían en el extranjero=>Residents who ten years earlier lived abroad
Residentes que un año antes vivían en otro municipio o en el extranjero=>Residents who one year earlier lived in another municipality or abroad
Asalariados con empleo temporal=>Employees with a temporary job
Ocupados con el lugar de trabajo registrado en otro municipio=>Employed people whose registered workplace is in another municipality
Viviendas turísticas sobre el total de viviendas=>Tourist dwellings as a share of all dwellings
Viviendas turísticas por km²=>Tourist dwellings per km²
Viviendas turísticas=>Tourist dwellings
Plazas en viviendas turísticas=>Bed places in tourist dwellings
Plazas por vivienda turística=>Bed places per tourist dwelling
Población=>Population
Densidad de población=>Population density
Población extranjera=>Foreign population
Edad media=>Mean age
Menores de # años=>Under # years
Tamaño medio del hogar=>Mean household size
Hogares unipersonales=>One-person households
Población nacida en el extranjero=>Foreign-born population
Población de # y más años=>Population aged # and over
Índice de envejecimiento=>Ageing index
Tasa de dependencia=>Dependency ratio
Razón de masculinidad=>Sex ratio
Renta neta media por persona=>Mean net income per person
Renta neta media por hogar=>Mean net income per household
Renta neta media por hogar relativa al municipio=>Mean net income per household relative to the municipality
Renta media por unidad de consumo=>Mean income per consumption unit
Renta mediana por unidad de consumo=>Median income per consumption unit
Renta bruta media por persona=>Mean gross income per person
Renta bruta media por hogar=>Mean gross income per household
Peso de los salarios en la renta=>Wages as a share of income
Peso de las pensiones en la renta=>Pensions as a share of income
Peso de las prestaciones por desempleo en la renta=>Unemployment benefits as a share of income
Peso de otras prestaciones en la renta=>Other benefits as a share of income
Peso de otros ingresos en la renta=>Other income as a share of income
Nivel #-# (posición media entre las secciones)=>Level #-# (mean position among the census tracts)
Trayectoria entre #-# y #-#=>Trajectory between #-# and #-#
Tipo de trayectoria=>Type of trajectory
Índice de Gini=>Gini index
Razón P#/P#=>P#/P# ratio
Población de nacionalidad marroquí=>Population of Moroccan nationality
Población de nacionalidad de otros países de África=>Population with the nationality of other African countries
Cociente de localización de la población marroquí=>Location quotient of the Moroccan population
Índice de disimilitud, nacionalidad marroquí frente a española=>Dissimilarity index, Moroccan and Spanish nationals
Índice de disimilitud, nacionalidad extranjera frente a española=>Dissimilarity index, foreign and Spanish nationals
Población de nacionalidad no europea=>Population of non-European nationality
Población nacida en otro país de Europa=>Population born in another European country
Población nacida en África=>Population born in Africa
Población nacida en América=>Population born in the Americas
Población nacida en Asia=>Population born in Asia
Razón de masculinidad de la población nacida en el extranjero=>Sex ratio of the foreign-born population
Índice de disimilitud de la población nacida en el extranjero=>Dissimilarity index of the foreign-born population
Índice de disimilitud de la población nacida en África=>Dissimilarity index of the population born in Africa
Índice de disimilitud de la población nacida en Marruecos=>Dissimilarity index of the population born in Morocco
Índice de disimilitud de la población nacida en América=>Dissimilarity index of the population born in the Americas
Brecha de pobreza relativa entre población extranjera y española=>Relative poverty gap between the foreign and the Spanish population
Brecha de pobreza relativa entre mujeres y hombres de # a # años=>Relative poverty gap between women and men aged # to #
Población llegada a España después de #=>Population that arrived in Spain after #
Población llegada a España entre # y #=>Population that arrived in Spain between # and #
Población llegada a España antes de #=>Population that arrived in Spain before #
Población que siempre ha vivido en España=>Population that has always lived in Spain
Población de # y más años con educación primaria e inferior=>Population aged # and over with primary education or less
Población de # y más años con primera etapa de secundaria=>Population aged # and over with lower secondary education
Población de # y más años con segunda etapa de secundaria o postsecundaria no superior=>Population aged # and over with upper secondary or post-secondary non-tertiary education
Población de # y más años con educación superior=>Population aged # and over with higher education
Hombres de # y más años con educación superior=>Men aged # and over with higher education
Mujeres de # y más años con educación superior=>Women aged # and over with higher education
Diferencia entre mujeres y hombres en educación superior=>Difference between women and men in higher education
Población nacida en España de # y más años con educación superior=>Spanish-born population aged # and over with higher education
Población nacida en el extranjero de # y más años con educación superior=>Foreign-born population aged # and over with higher education
Población nacida en el extranjero de # y más años con educación primaria e inferior=>Foreign-born population aged # and over with primary education or less
Población ocupada de # y más años=>Employed population aged # and over
Tasa de actividad del Censo=>Census activity rate
Tasa de paro del Censo=>Census unemployment rate
Población de # y más años perceptora de pensión=>Population aged # and over receiving a pension
Población estudiante de # y más años=>Students aged # and over
Población de # y más años en otra situación de inactividad=>Population aged # and over otherwise inactive
Hombres ocupados de # y más años=>Employed men aged # and over
Mujeres ocupadas de # y más años=>Employed women aged # and over
Ocupados en dirección, gerencia y ocupaciones profesionales o técnicas=>Employed in management, professional or technical occupations
Ocupados en ocupaciones elementales=>Employed in elementary occupations
Ocupados en agricultura, ganadería, silvicultura y pesca=>Employed in agriculture, livestock, forestry and fishing
Ocupados en la industria=>Employed in industry
Ocupados en la construcción=>Employed in construction
Ocupados en los servicios=>Employed in services
Ocupados por cuenta propia=>Self-employed
Índice de aislamiento de la población marroquí=>Isolation index of the Moroccan population
Participación=>Turnout
Abstención=>Abstention
Voto en blanco=>Blank votes
Voto nulo=>Invalid votes
Censo electoral=>Registered voters
Fuerza más votada=>Party with most votes
Actividad=>Activity
Desempleo=>Unemployment
Desempleo de larga duración=>Long-term unemployment
Parados de larga duración=>Long-term unemployed
Pensión bajo el # %=>Pension below # %
Cobertura de pensiones=>Pension coverage
Afiliados por pensionista=>Contributors per pensioner
Pensión mediana=>Median pension
Vive sola=>Lives alone
Edad mediana=>Median age
Ancianidad=>Old age
Densidad nocturna=>Night-time density
Estudios superiores=>Higher education
Feminización estudios superiores=>Women in higher education
Renta por m²=>Rent per m²
Renta al mes=>Monthly rent
Inmuebles=>Properties
Índice del alquiler=>Rental index
Variación anual=>Annual change
Nacida en el mismo municipio en que reside=>Born in the municipality of residence
Nacida en otro municipio de la provincia=>Born in another municipality of the province
Nacida en otra provincia de Andalucía=>Born in another province of Andalusia
Nacida en otra comunidad autónoma=>Born in another region of Spain
Urbanización=>Urbanisation
Urbanización (nivel #)=>Urbanisation (level #)
En centro urbano=>In urban centre
En agrupación urbana=>In urban cluster
En celdas rurales=>In rural cells
Urbanización del municipio=>Urbanisation of the municipality
Urbanización del municipio (nivel #)=>Urbanisation of the municipality (level #)
Establecimientos=>Establishments
Por # habitantes=>Per # inhabitants
# o más asalariados=># or more employees
Inmobiliarias, profesionales, auxiliares y otros servicios=>Real estate, professional, support and other services
Comercio=>Retail and wholesale
Construcción=>Construction
Agricultura, ganadería, silvicultura y pesca=>Agriculture, livestock, forestry and fishing
Administración pública, educación y sanidad=>Public administration, education and health
Hostelería=>Accommodation and food services
Industria, energía, agua y residuos=>Industry, energy, water and waste
Transporte y almacenamiento=>Transport and storage
Banca y seguros=>Banking and insurance
Información y comunicaciones=>Information and communications
No principales=>Non-main
En propiedad=>Owned
En alquiler=>Rented
Otro régimen=>Other tenure
Hasta # m²=>Up to # m²
Más de # m²=>More than # m²
Menos de # m² por ocupante=>Less than # m² per occupant
Unifamiliares=>Single-family
Antes de #=>Before #
Desde #=>Since #
Cinco o más personas=>Five or more people
Persona sola de # y más=>One person aged # and over
Un solo progenitor=>Lone parent
Pareja con hijos=>Couple with children
Pareja sin hijos=>Couple with no children
Solteras=>Single
Casadas=>Married
Viudas=>Widowed
Separadas o divorciadas=>Separated or divorced
En otro municipio, diez años antes=>In another municipality, ten years earlier
En el extranjero, diez años antes=>Abroad, ten years earlier
Fuera del municipio, un año antes=>Outside the municipality, one year earlier
Empleo temporal=>Temporary employment
Trabajo en otro municipio=>Works in another municipality
% de viviendas=>% of dwellings
Por km²=>Per km²
Viviendas=>Dwellings
Plazas=>Bed places
Plazas por vivienda=>Bed places per dwelling
Nacida en el extranjero=>Foreign-born
# y más años=>Aged # and over
Neta media por persona=>Mean net per person
Neta media por hogar=>Mean net per household
Media por unidad de consumo=>Mean per consumption unit
Mediana por unidad de consumo=>Median per consumption unit
Bruta media por persona=>Mean gross per person
Bruta media por hogar=>Mean gross per household
Renta neta por persona=>Net income per person
Extranjeros=>Foreign nationals
Relativa al municipio=>Relative to the municipality
Salario=>Wages
Pensiones=>Pensions
Prestaciones por desempleo=>Unemployment benefits
Otras prestaciones=>Other benefits
Otros ingresos=>Other income
Nivel=>Level
Trayectoria=>Trajectory
Tipo=>Type
Bajo # €=>Below # €
Bajo # €, hombres=>Below # €, men
Bajo # €, mujeres=>Below # €, women
Bajo el # % de la mediana=>Below # % of the median
Sobre el # % de la mediana=>Above # % of the median
Bajo el # %, españoles=>Below # %, Spanish
Bajo el # %, extranjeros=>Below # %, foreign
Nacionalidad marroquí=>Moroccan nationality
Cociente de localización marroquí=>Moroccan location quotient
Disimilitud marroquí=>Moroccan dissimilarity
Disimilitud extranjera=>Foreign dissimilarity
Nacionalidad no europea=>Non-European nationality
Nacida en Europa=>Born in Europe
Nacida en África=>Born in Africa
Nacida en América=>Born in the Americas
Nacida en Asia=>Born in Asia
Masculinidad de los nacidos fuera=>Sex ratio of the foreign-born
Disimilitud, nacidos fuera=>Dissimilarity, foreign-born
Disimilitud, nacidos en África=>Dissimilarity, born in Africa
Disimilitud, nacidos en Marruecos=>Dissimilarity, born in Morocco
Disimilitud, nacidos en América=>Dissimilarity, born in the Americas
Brecha extranjeros y españoles=>Gap between foreign and Spanish nationals
Brecha mujeres y hombres=>Gap between women and men
Llegada después de #=>Arrived after #
Llegada entre # y #=>Arrived between # and #
Llegada antes de #=>Arrived before #
Siempre en España=>Always in Spain
Primaria e inferior=>Primary or less
Primera etapa de secundaria=>Lower secondary
Segunda etapa de secundaria=>Upper secondary
Educación superior=>Higher education
Superior, hombres=>Higher, men
Superior, mujeres=>Higher, women
Diferencia mujeres y hombres=>Difference between women and men
Superior, nacidos en España=>Higher, Spanish-born
Superior, nacidos en el extranjero=>Higher, foreign-born
Primaria e inferior, nacidos en el extranjero=>Primary or less, foreign-born
Ocupados=>Employed
Tasa de actividad=>Activity rate
Tasa de paro=>Unemployment rate
Perceptores de pensión=>Pension recipients
Estudiantes=>Students
Otra inactividad=>Otherwise inactive
Ocupados, hombres=>Employed, men
Ocupadas, mujeres=>Employed, women
Tasa de paro, hombres=>Unemployment rate, men
Tasa de paro, mujeres=>Unemployment rate, women
Ocupados, nacidos en España=>Employed, Spanish-born
Ocupados, nacidos en el extranjero=>Employed, foreign-born
Tasa de paro, nacidos en España=>Unemployment rate, Spanish-born
Tasa de paro, nacidos en el extranjero=>Unemployment rate, foreign-born
Dirección y profesionales=>Management and professionals
Ocupaciones elementales=>Elementary occupations
Agricultura y pesca=>Agriculture and fishing
Industria=>Industry
Servicios=>Services
Cuenta propia=>Self-employed
Aislamiento marroquí=>Moroccan isolation
% de los parados=>% of the unemployed
% de los pensionistas de jubilación=>% of retirement pensioners
afiliados por # pensionistas=>contributors per # pensioners
€ al mes=>€ per month
% de la población=>% of the population
años=>years
por # de # y más=>per # aged # and over
habitantes por km² habitado=>inhabitants per inhabited km²
% de # a # años=>% aged # to #
mujeres por hombre=>women per man
€/m² al mes=>€/m² per month
m² construidos=>m² built
inmuebles=>properties
índice, # = #=>index, # = #
% sobre el año anterior=>% on the previous year
índice de # a #=>index from # to #
veces el porcentaje del municipio=>times the percentage of the municipality
categoría=>category
% de la población en la malla=>% of the population in the grid
establecimientos=>establishments
por # habitantes=>per # inhabitants
% de los establecimientos=>% of establishments
% de las viviendas=>% of dwellings
% de las viviendas principales=>% of main dwellings
% de los hogares=>% of households
% de la población de # y más años=>% of the population aged # and over
% de los nacidos antes de #=>% of those born before #
% de los asalariados=>% of employees
% de los ocupados=>% of the employed
viviendas por km²=>dwellings per km²
viviendas=>dwellings
plazas=>bed places
plazas por vivienda=>bed places per dwelling
hab./km²=>inhab./km²
personas por hogar=>people per household
por # menores de #=>per # under #
por # de # a #=>per # aged # to #
hombres por # mujeres=>men per # women
índice, municipio = #=>index, municipality = #
posición de # a #=>position from # to #
puntos de posición=>position points
índice #-#=>index #-#
veces=>times
% de los hombres=>% of men
% de las mujeres=>% of women
% de la población española=>% of the Spanish population
% de la población extranjera=>% of the foreign population
puntos porcentuales=>percentage points
% de # y más años=>% of those aged # and over
% de los hombres de # y más años=>% of men aged # and over
% de las mujeres de # y más años=>% of women aged # and over
% de la población nacida en España de # y más años=>% of the Spanish-born population aged # and over
% de la población nacida en el extranjero de # y más años=>% of the foreign-born population aged # and over
% de los activos=>% of the labour force
% de los hombres activos=>% of the male labour force
% de las mujeres activas=>% of the female labour force
% de los activos nacidos en España=>% of the Spanish-born labour force
% de los activos nacidos en el extranjero=>% of the foreign-born labour force
% de la población del grupo=>% of the population of the group
% del censo=>% of registered voters
% del voto válido=>% of valid votes
% de los votantes=>% of those who voted
electores=>voters
candidatura=>party list
viviendas turísticas=>tourist dwellings
Directorio=>Directory
ipva=>INE, rental price index
consulta a medida=>custom query
Aproximación por secciones: cada sección cuenta entera en el barrio que ocupa la mayor parte de su superficie dentro del plano.=>Approximation by census tract: each census tract counts whole in the neighbourhood that takes up most of its area within the plan.
Incluye # sección casi entera fuera del plano con la mayoría de sus calles en el núcleo de @.=>It includes # census tract almost entirely outside the plan with most of its streets in the built-up area of @.
Incluye # secciones casi enteras fuera del plano con la mayoría de sus calles en el núcleo de @.=>It includes # census tracts almost entirely outside the plan with most of their streets in the built-up area of @.
Incluye # secciones con la mayor parte fuera del plano.=>It includes # census tracts with most of their area outside the plan.
Incluye # sección con la mayor parte fuera del plano.=>It includes # census tract with most of its area outside the plan.
Solo el # % de su superficie está dentro del plano; el callejero del INE sitúa todas sus calles en el núcleo de @.=>Only # % of its area is within the plan; the INE street directory places all its streets in the built-up area of @.
Zona ERACIS @: barrio @ del atlas (periurbana, # % de su superficie en el plano en ese barrio).=>ERACIS area @: neighbourhood @ of the atlas (peri-urban, # % of its area in the plan in that neighbourhood).
Zona ERACIS @: barrio @ del atlas (entera, # % de su superficie en el plano en ese barrio).=>ERACIS area @: neighbourhood @ of the atlas (whole, # % of its area in the plan in that neighbourhood).
Entre paréntesis, la entidad singular con más tramos de calle en la sección, según el callejero del INE=>In brackets, the population entity with most street sections in the census tract, according to the INE street directory
Cambio de régimen=>Change of protection rule
El puesto ordena las secciones con valor publicado (# es el valor más alto; no es un juicio: en unos indicadores más es mejor y en otros, peor) con la regla del ranking; las cotas solo entran en su extremo cuando la fuente lo garantiza.=>The rank orders the census tracts with a published value (# is the highest value; it is not a judgement: in some indicators more is better and in others, worse) with the rule of the ranking; bounds only enter at their end when the source guarantees it.
Diferencia de @ respecto de @: en puntos para porcentajes, en años para edades y en porcentaje para el resto; para la población, el peso de cada una.=>Difference of @ from @: in points for percentages, in years for ages and in percentage for the rest; for the population, the share of each one.
Dos unidades de niveles distintos se comparan como áreas: el valor de cada una describe su conjunto, no a las personas que viven en ella.=>Two units of different levels are compared as areas: the value of each one describes the whole of it, not the people who live in it.
El contorno de una sección o un distrito puede cambiar entre seccionados: el periodo de la tabla es el que se compara.=>The outline of a census tract or a district can change between census tract maps: the period in the table is the one compared.
Para cada indicador, el último periodo que las dos tienen en la misma tabla.=>For each indicator, the last period that both have in the same table.
Los valores de la zona son agregados propios de sus secciones.=>The values of the area are own aggregates of its census tracts.
Los valores del barrio son agregados propios de sus secciones.=>The values of the neighbourhood are own aggregates of its census tracts.
Los valores de cada sección están en su ficha.=>The values of each census tract are in its profile.
(alguna de sus secciones solo tiene cota o está oculta; si todas tienen valor o una cota del mismo signo, se da la cota de la zona, con «≤» o «≥»):=>(some of its census tracts only have a bound or are hidden; if all have a value or a bound of the same sign, the bound of the area is given, with “≤” or “≥”):
(alguna de sus secciones solo tiene cota o está oculta; si todas tienen valor o una cota del mismo signo, se da la cota del barrio, con «≤» o «≥»):=>(some of its census tracts only have a bound or are hidden; if all have a value or a bound of the same sign, the bound of the neighbourhood is given, with “≤” or “≥”):
(≤ o ≥: el valor real es igual o menor, o igual o mayor; no se calcula diferencia):=>(≤ or ≥: the real value is equal or lower, or equal or higher; no difference is calculated):
(índice propio, bloque Trayectoria):=>(own index, Trajectory block):
(índice propio, bloque Trayectoria): no calculable o sin dato, #.=>(own index, Trajectory block): not calculable or no data, #.
sin índice: la sección no tiene valores publicados suficientes en las dos ventanas (las cotas no entran).=>no index: the census tract does not have enough published values in the two windows (bounds do not enter).
Tercio bajo sin cambio, #; no calculable o sin dato, #.=>Bottom third, no change, #; not calculable or no data, #.
Con valor: # de # (# %); no procede en #.=>With a value: # of # (# %); not applicable in #.
La serie se corta en MES #: antes el INE divide por las viviendas del Censo de # y desde esa edición por las del Censo de #, así que el porcentaje de antes no se compara con el de después.=>The series breaks in MES #: before, the INE divides by the dwellings of the # Census and from that edition by those of the # Census, so the percentage before is not compared with the one after.
La serie se corta en MES #.=>The series breaks in MES #.
El INE lo rotula como porcentaje; es un índice en escala de # a #, calculado sin el # % de rentas más bajas y más altas.=>The INE labels it as a percentage; it is an index on a scale from # to #, calculated without the # % of lowest and highest incomes.
El INE rotula esta serie como porcentaje; sus valores son euros.=>The INE labels this series as a percentage; its values are euros.
Solo # y con cobertura parcial por secreto estadístico (la leyenda la indica).=>Only # and with partial coverage because of statistical confidentiality (the legend shows it).
Solo hay datos de #, con cobertura parcial por secreto estadístico: en # tienen valor # de las # secciones.=>There are only data for #, with partial coverage because of statistical confidentiality: in #, # of the # census tracts have a value.
Fuente distinta del Censo del INE de otros bloques: no se compara ni se encadena con él.=>A different source from the INE Census of other blocks: it is neither compared nor chained with it.
#, sin dato: SIMA aún no lo publica.=>#, no data: SIMA does not publish it yet.
SIMA aún no lo publica.=>SIMA does not publish it yet.
Mide la evolución del precio de la vivienda alquilada como residencia habitual desde # (fuentes tributarias), no su nivel: compara la subida, no cuál es más cara.=>It measures how the price of dwellings rented as main homes has changed since # (tax sources), not its level: it compares the rise, not which one is more expensive.
Inmuebles de personas físicas alquilados como vivienda habitual (IRPF y Catastro), sin los pactados con parientes: no son todas las viviendas en alquiler.=>Properties let by individuals as main homes (income tax and cadastre), without those agreed with relatives: they are not all the rented dwellings.
Mediana de los alquileres de vivienda habitual de personas físicas (IRPF y Catastro), sin los pactados con parientes.=>Median rent of main homes let by individuals (income tax and cadastre), without those agreed with relatives.
Las ediciones no son siempre del mismo mes: la diferencia entre invierno y verano puede recoger estacionalidad.=>The editions are not always of the same month: the difference between winter and summer may reflect seasonality.
Agregado propio: puntos del Directorio a # MES # contados en las secciones de # del INE.=>Own aggregate: points of the Directory on # MES # counted in the # census tracts of the INE.
Empleo registrado: afiliaciones en alta a la Seguridad Social y mutualistas de MUFACE; cuenta afiliaciones, no personas.=>Registered employment: active Social Security registrations and members of MUFACE; it counts registrations, not people.
Atlas de renta (ADRH), tabla #, seccionado de # con contornos corregidos=>Income Atlas (ADRH), table #, # census tract map with corrected outlines
. Con valor: # de # (# %).=>. With a value: # of # (# %).
Censo de Población y Viviendas #, tabla a medida, agregado propio.=>Population and Housing Census #, custom table, own aggregate.
Censo de Población y Viviendas #, tabla a medida, seccionado de #.=>Population and Housing Census #, custom table, # census tract map.
SIMA, explotación del Censo Anual de Población, consultas #, #, #, #, #, suma de secciones.=>SIMA, based on the Annual Population Census, queries #, #, #, #, #, sum of census tracts.
EPABRA, consultas #, #, #, #, #, #, #, #, #, #, agregado propio.=>EPABRA, queries #, #, #, #, #, #, #, #, #, #, own aggregate.
EPABRA, consultas #, #, #, #, #, #, #, #, #, #, seccionado de #.=>EPABRA, queries #, #, #, #, #, #, #, #, #, #, # census tract map.
Índice de Precios de Vivienda en Alquiler (INE), tablas #, # y #.=>Housing Rental Price Index (INE), tables #, # and #.
Viviendas turísticas (INE), tablas # y #, agregado propio.=>Tourist dwellings (INE), tables # and #, own aggregate.
Viviendas turísticas (INE), tablas # y #, seccionado de #.=>Tourist dwellings (INE), tables # and #, # census tract map.
Directorio de empresas y establecimientos, a # MES #, agregado propio.=>Directory of companies and establishments, on # MES #, own aggregate.
SERPAVI, Ministerio de Vivienda y Agenda Urbana, seccionado de #.=>SERPAVI, Ministry of Housing and Urban Agenda, # census tract map.
SERPAVI, Ministerio de Vivienda y Agenda Urbana, agregado propio.=>SERPAVI, Ministry of Housing and Urban Agenda, own aggregate.
Recuentos oficiales de cada convocatoria (Elecciones (Ministerio del Interior)) y sumas propias a partir de ellos.=>Official counts of each election (Ministry of the Interior) and own sums built from them.
La provincia lleva el valor que publica el INE para ella (tabla #); no es un agregado de la página.=>The province carries the value that the INE publishes for it (table #); it is not an aggregate of the page.
No se agrega: un índice de desigualdad necesita las rentas individuales.=>Not aggregated: an inequality index needs individual incomes.
La búsqueda sigue el modelo del Sistema Integrado de Datos Municipales (SIDAMUN), aplicado a @ y por debajo del municipio.=>The search follows the model of the Integrated System of Municipal Data (SIDAMUN), applied to @ and below the municipality.
Las cotas y los ocultos no entran en las condiciones: las unidades que no se pueden evaluar se cuentan aparte.=>Bounds and hidden values do not enter the conditions: the units that cannot be assessed are counted separately.
Elige un ámbito y una o varias condiciones «indicador, operador, valor», y combínalas.=>Choose a level and one or more “indicator, operator, value” conditions, and combine them.
Cada indicador usa su último periodo con valor en el ámbito elegido.=>Each indicator uses its last period with a value at the chosen level.
# de # secciones censales en el ámbito (sin condiciones aplicadas).=># of # census tracts at this level (no conditions applied).
No se reparten valores entre secciones: para una evolución sobre el mismo territorio, mejor el distrito o el municipio.=>Values are not shared out between census tracts: for a series over the same territory, the district or the municipality is better.
No se reparten valores entre secciones: para una evolución sobre el mismo territorio, mejor el municipio.=>Values are not shared out between census tracts: for a series over the same territory, the municipality is better.
@ tiene el mismo contorno en los seccionados de # a #, con los que casan los años de esta serie: sus valores se refieren al mismo territorio.=>@ has the same outline in the census tract maps of # to #, which match the years of this series: its values refer to the same territory.
@ tiene el mismo contorno en el seccionado de #, con el que casan los años de esta serie: sus valores se refieren al mismo territorio.=>@ has the same outline in the census tract map of #, which matches the years of this series: its values refer to the same territory.
# (Padrón): contorno distinto en el seccionado de # (difiere en # m²)=># (Padrón): different outline in the census tract map of # (it differs by # m²)
# (Padrón): contorno distinto en el seccionado de # (comparte el # % de la superficie con el anterior)=># (Padrón): different outline in the census tract map of # (it shares # % of its area with the previous one)
#: código nuevo en el seccionado de #.=>#: new code in the census tract map of #.
Círculo hueco: cota (≤ o ≥), sin unir a la línea; en blanco, los años ocultos o sin dato.=>Hollow circle: bound (≤ or ≥), not joined to the line; blank, the years that are hidden or have no data.
Valores publicados por el INE o agregados propios a partir de ellos.=>Values published by the INE or own aggregates built from them.
Valores publicados por el IECA o agregados propios a partir de ellos.=>Values published by the IECA or own aggregates built from them.
En el seccionado con el que casan esos años, alguna sección cruza el límite de la unidad y cuenta entera donde vive la mayoría de su población: hasta el # % de la población contada vive fuera y falta hasta el # % de la propia.=>In the census tract map that matches those years, some census tract crosses the boundary of the unit and counts whole where most of its population lives: up to # % of the population counted lives outside and up to # % of its own is missing.
Un salto entre dos años puede venir de ahí.=>A jump between two years may come from that.
# indicadores: # con diferencia, # recuento con su peso y # sin dato en algún ámbito o sin periodo común en la misma tabla.=># indicators: # with a difference, # count with its share and # with no data at some level or no common period in the same table.
@ es el # % de @; peso en la provincia: # % y # %=>@ is # % of @; share of the province: # % and # %
@: sin valor: el recuento quedaría incompleto, porque @ tiene cota u oculto del INE, y una suma sin esa unidad no es el total=>@: no value: the count would be incomplete, because @ has an INE bound or hidden value, and a sum without that unit is not the total
@: no calculable: el denominador es el Censo de # y en su seccionado la unidad no tiene ninguna sección=>@: not calculable: the denominator is the # Census and in its census tract map the unit has no census tract
No calculable: el denominador es el Censo de # y en su seccionado la unidad no tiene ninguna sección=>Not calculable: the denominator is the # Census and in its census tract map the unit has no census tract
No calculable: el INE no conoce el dato de más del # % de los casos de la unidad: umbral propio de fiabilidad=>Not calculable: the INE does not know the value of more than # % of the cases in the unit: own reliability threshold
No procede en # unidades: no entran en la ordenación.=>Not applicable in # units: they do not enter the ranking.
No procede en # unidad: no entra en la ordenación.=>Not applicable in # unit: it does not enter the ranking.
no procede: en el seccionado de # ninguna sección tiene dentro de la unidad la mayoría de su población=>not applicable: in the census tract map of #, no census tract has most of its population inside the unit
no procede: @ se segregó de @ en #: el INE cuenta como llegados de otro municipio a quienes ya vivían allí en #=>not applicable: @ split off from @ in #: the INE counts as arrivals from another municipality those who already lived there in #
Sin pirámide de @ en #: hasta # el Padrón da un solo municipio, @, del que @ se segregó ese año: sus secciones de entonces no siguen el límite actual.=>No pyramid of @ in #: until # the Padrón gives a single municipality, @, from which @ split off that year: its census tracts of that time do not follow the present boundary.
Agregado sin valor: alguna de sus unidades tiene el porcentaje oculto y sin ella no se llega al # % de la población=>Aggregate with no value: the percentage is hidden in some of its units and without it # % of the population is not reached
Agregado sin valor: ningún inmueble de este tipo en la fuente=>Aggregate with no value: no property of this type in the source
Cota inferior del agregado (≤), fuera de tramos=>Aggregate lower bound (≤), outside the classes
Cota superior del agregado (≥), fuera de tramos=>Aggregate upper bound (≥), outside the classes
Con trama: # de ellas tiene cota del agregado (≥) y está con certeza en esta clase=>Hatched: # of them has an aggregate bound (≥) and is, with certainty, in this class
Con trama: # de ellas tiene cota del agregado (≤) y está con certeza en esta clase=>Hatched: # of them has an aggregate bound (≤) and is, with certainty, in this class
Con trama: # de ellas tienen cota del agregado (≥) y están con certeza en esta clase=>Hatched: # of them have an aggregate bound (≥) and are, with certainty, in this class
# unidades tienen menos de # inmuebles, base pequeña (*): su valor puede cambiar mucho de un año a otro.=># units have fewer than # properties, a small base (*): their value can change a lot from one year to the next.
# unidad tiene menos de # inmuebles, base pequeña (*): su valor puede cambiar mucho de un año a otro.=># unit has fewer than # properties, a small base (*): its value can change a lot from one year to the next.
Inmuebles: viviendas en alquiler de la misma fuente, tipo y año de #=>Properties: rented dwellings of the same source and type, year #
Habitantes: población del Censo a # MES #=>Inhabitants: Census population on # MES #
Habitantes: sin dato, porque la página no tiene la población del seccionado con el que casa esta edición.=>Inhabitants: no data, because the page does not have the population of the census tract map that matches this edition.
@ comparte los puestos #–# de # con otra unidad con cota: su orden entre ellas no se conoce.=>@ shares ranks #–# of # with another bounded unit: the order among them is not known.
@ comparte los puestos #–# de # con otras # unidades con cota: su orden entre ellas no se conoce.=>@ shares ranks #–# of # with # other bounded units: the order among them is not known.
Las # unidades acotadas por el INE (≤) están, con certeza, en el mínimo publicado (#) o por debajo, así que empatan en los puestos #–# con las # unidades cuyo valor publicado es ese mínimo.=>The # units bounded by the INE (≤) are, with certainty, at the lowest published value (#) or below it, so they tie at ranks #–# with the # units whose published value is that minimum.
La unidad acotada por el INE (≤) está, con certeza, por debajo del mínimo publicado (# veces): ocupa el último puesto.=>The unit bounded by the INE (≤) is, with certainty, below the lowest published value (# times): it takes the last place.
Base pequeña: ≤ # habitantes (menos de #)=>Small base: ≤ # inhabitants (fewer than #)
Territorio aproximado con el seccionado de #: falta el # % de la propia=>Approximate territory with the census tract map of #: # % of its own is missing
@: # % de las viviendas colectivas en alquiler=>@: # % of rented flats
@: # % de los establecimientos=>@: # % of establishments
Se calcula en tu navegador con los valores publicados de cada unidad y las mismas reglas que los agregados propios de comarca y provincia.=>It is calculated in your browser with the published values of each unit and the same rules as the own aggregates of comarca and province.
La zona se guarda solo en este navegador; no viaja en la dirección de la página.=>The area is stored only in this browser; it does not travel in the page address.
# de # municipios · # habitantes según el Censo a # MES #.=># of # municipalities · # inhabitants according to the Census on # MES #.
Un recuento absoluto no se pinta en coropleta: el mapa muestra los establecimientos por # habitantes.=>An absolute count is not drawn as a choropleth: the map shows the establishments per # inhabitants.
Un recuento absoluto no se pinta en coropleta: el mapa muestra las viviendas turísticas por km².=>An absolute count is not drawn as a choropleth: the map shows the tourist dwellings per km².
Por año de llegada a España=>By year of arrival in Spain
Lugar y país de nacimiento=>Place and country of birth
Edad, sexo y nacionalidad=>Age, sex and nationality
Zonas desfavorecidas de la ERACIS=>ERACIS disadvantaged areas
Zonas desfavorecidas=>Disadvantaged areas
Tabla de las zonas de la ERACIS en @=>Table of the ERACIS areas in @
Población del área de la Estrategia, Padrón #=>Population of the area of the Strategy, Padrón #
# zonas en # municipios;=># areas in # municipalities;
# secciones del seccionado de # en zona.=># census tracts of the # map in an area.
No se dibuja ni se agrega.=>It is neither drawn nor aggregated.
No se ha localizado plan local publicado.=>No published local plan has been found.
La Junta de Andalucía no publica qué secciones forman cada zona: el nivel es una reconstrucción propia desde los planes locales, zona a zona.=>The Regional Government of Andalusia does not publish which census tracts form each area: the level is an own reconstruction from the local plans, area by area.
Cada sección entra entera o no entra, por mayoría de población, de superficie en el mapa del plan o de tramos del callejero del INE; lo que queda fuera se declara.=>Each census tract enters whole or does not enter, by majority of population, of area on the map of the plan or of sections of the INE street directory; what is left out is stated.
El nivel «Zona desfavorecida (ERACIS)» se elige en la barra; su ficha, su mapa y su ranking usan las secciones de la tabla.=>The level “Disadvantaged area (ERACIS)” is chosen in the bar; its profile, its map and its ranking use the census tracts in the table.
La última columna es la población del área estadística con la que la Estrategia identificó cada zona (Padrón a # MES #, anexo I del documento aprobado en #): secciones contiguas que, según la propia Estrategia, abarcan más que la zona.=>The last column is the population of the statistical area with which the Strategy identified each area (Padrón on # MES #, annex I of the document approved in #): adjoining census tracts that, according to the Strategy itself, cover more than the area.
Cada área es un grupo de secciones del seccionado de # y se dibuja con esos contornos, que no son los de hoy.=>Each area is a group of census tracts of the # map and is drawn with those outlines, which are not today’s.
Los valores son los que publica el catálogo; la página no los recalcula ni los pasa a las secciones actuales.=>The values are those published by the catalogue; the page neither recalculates them nor carries them over to the present census tracts.
Solo analiza los municipios de más de # habitantes: en @, la capital, @ y @.=>It only analyses municipalities with more than # inhabitants: in @, the capital, @ and @.
Un área entra en el catálogo cuando supera el valor de referencia en al menos uno de los tres; las dimensiones son los indicadores que lo superan.=>An area enters the catalogue when it exceeds the reference value in at least one of the three; the dimensions are the indicators that exceed it.
Las áreas sin nombre son áreas estadísticas nuevas de #, que el catálogo identifica solo por su código.=>The areas with no name are new statistical areas of #, which the catalogue identifies only by their code.
El nivel (crítica, severa, media, leve) es la clasificación del catálogo.=>The level (critical, severe, medium, slight) is the classification of the catalogue.
IEST: población de # y más años analfabeta o sin estudios, sobre la de # y más (valor de referencia # %).=>IEST: population aged # and over who cannot read or have no schooling, out of those aged # and over (reference value # %).
IPAR: parados de # y más años sobre la población activa de esa edad (# %).=>IPAR: unemployed aged # and over out of the labour force of that age (# %).
IVIV: viviendas familiares en edificios en estado ruinoso, malo o deficiente, sobre el total de viviendas familiares (# %).=>IVIV: family dwellings in buildings in ruinous, bad or poor condition, out of all family dwellings (# %).
Clases del catálogo.=>Classes of the catalogue.
Dibujadas # de # áreas vulnerables, # habitantes en #.=>Drawn # of # vulnerable areas, # inhabitants in #.
Municipios analizados: # de #; secciones de # en áreas vulnerables: # de las # de esos tres municipios.=>Municipalities analysed: # of #; census tracts of # in vulnerable areas: # of the # in those three municipalities.
Barrios vulnerables de #: # áreas vulnerables, # secciones de # y # habitantes en #.=>Vulnerable neighbourhoods of #: # vulnerable areas, # census tracts of # and # inhabitants in #.
Severa=>Severe
Nivel severa=>Severe level
El enlace pide la unidad «#», que no existe en esta versión del atlas.=>The link asks for the unit “#”, which does not exist in this version of the atlas.
Se muestra la Ficha de la provincia.=>The profile of the province is shown.
padrón municipal, MES # (tabla # del plan): # personas; sus secciones suman # en el Censo Anual a # MES # (# %).=>municipal register, MES # (table # of the plan): # people; its census tracts add up to # in the Annual Census on # MES # (# %).
INE # según el plan (# personas, # % en el núcleo): # personas; sus secciones suman # en el Censo Anual a # MES # (# %).=>INE # according to the plan (# people, # % in the built-up area): # people; its census tracts add up to # in the Annual Census on # MES # (# %).
Reconstrucción propia: entidad singular @; la sección que la contiene entra por mayoría de población (# de sus # habitantes en #).=>Own reconstruction: population entity @; the census tract that contains it enters by majority of population (# of its # inhabitants in #).
secciones de la lista del plan en las que la zona reúne la mayoría de su población=>census tracts of the list of the plan where the area holds most of its population
Preparando la imagen…=>Preparing the image…
Copiado=>Copied
Enlace copiado=>Link copied
Tabla copiada=>Table copied
Cerrar=>Close
Repartida entre centros de servicios sociales según el mapa municipal: # % Casco Antiguo, # % @ de su superficie zonificada; sus recuentos se prorratean y en el mapa figura en el centro principal.=>Shared between social services centres according to the municipal map: # % Casco Antiguo, # % @ of its zoned area; its counts are apportioned and on the map it appears in the main centre.
Lista # secciones del seccionado de # (# de # casadas), varias solo en parte: la zona se trazó por sección, distrito y vía.=>It lists # census tracts of the # map (# of # matched), several only in part: the area was drawn by census tract, district and street.
secciones con la mayor parte de sus calles dentro del contorno del mapa # (calles del callejero del INE leídas sobre el mapa)=>census tracts with most of their streets inside the outline of map # (streets of the INE street directory read on the map)
Reconstrucción propia: secciones con la mayor parte de sus calles dentro del contorno del mapa # (calles del callejero del INE leídas sobre el mapa).=>Own reconstruction: census tracts with most of their streets inside the outline of map # (streets of the INE street directory read on the map).
Reconstrucción propia: secciones de la lista del plan en las que la zona reúne la mayoría de su población.=>Own reconstruction: census tracts of the list of the plan where the area holds most of their population.
Reconstrucción propia por secciones.=>Own reconstruction by census tract.
núcleos de Las Norias y San Agustín: secciones cuya entidad singular mayoritaria en el callejero es Las Norias o San Agustín (mapa #)=>built-up areas of Las Norias and San Agustín: census tracts whose main population entity in the street directory is Las Norias or San Agustín (map #)
núcleos de Pampanico y Tarambana: la sección cuyas entidades singulares en el callejero son solo Pampanico y Tarambana (mapa #)=>built-up areas of Pampanico and Tarambana: the census tract whose only population entities in the street directory are Pampanico and Tarambana (map #)
entidad singular La Gangosa (Vistasol es parte de su núcleo): secciones cuya entidad mayoritaria en el callejero es La Gangosa=>population entity La Gangosa (Vistasol is part of its built-up area): census tracts whose main entity in the street directory is La Gangosa
entidad singular @: la sección cuya entidad mayoritaria en el callejero es @=>population entity @: the census tract whose main entity in the street directory is @
entidad singular @; la sección que la contiene entra por mayoría de población (# de sus # habitantes en #)=>population entity @; the census tract that contains it enters by majority of population (# of its # inhabitants in #)
padrón municipal, MES # (tabla # del plan; = núcleos de Pampanico # y Tarambana # de la tabla #): # personas; sus secciones suman # en el Censo Anual a # MES # (# %).=>municipal register, MES # (table # of the plan; = built-up areas of Pampanico # and Tarambana # in table #): # people; its census tracts add up to # in the Annual Census on # MES # (# %).
nomenclátor # según el plan (La Gangosa, # personas): # personas; sus secciones suman # en el Censo Anual a # MES # (# %).=># gazetteer according to the plan (La Gangosa, # people): # people; its census tracts add up to # in the Annual Census on # MES # (# %).
padrón municipal del anexo XIV (#): # personas en la zona, # en las secciones donde es mayoría.=>municipal register in annex XIV (#): # people in the area, # in the census tracts where it is the majority.
Control: padrón municipal, MES # (tabla # del plan): # personas; sus secciones suman # en el Censo Anual a # MES # (# %).=>Check: municipal register, MES # (table # of the plan): # people; its census tracts add up to # in the Annual Census on # MES # (# %).
Control: padrón municipal del anexo XIV (#): # personas en la zona, # en las secciones donde es mayoría.=>Check: municipal register in annex XIV (#): # people in the area, # in the census tracts where it is the majority.
Control:=>Check:
Un mapa por zona con el contorno sobre el callejero; dice que explotó el padrón por secciones, pero no da sus códigos.=>One map per area with the outline over the street map; it says that it used the register by census tract, but does not give their codes.
API Features del INE (colecciones Secciones_# a Secciones_# y SU.VectorStatisticalUnit) y, los de # a #, del fichero nacional del seccionado.=>INE Features API (collections Secciones_# to Secciones_# and SU.VectorStatisticalUnit) and, those of # to #, from the national file of census tract outlines.
Ministerio de Vivienda y Agenda Urbana, Observatorio de la Vulnerabilidad Urbana, Catálogo de Barrios Vulnerables # (edición #/#), consultado el #-#-#.=>Ministry of Housing and Urban Agenda, Observatory of Urban Vulnerability, Catalogue of Vulnerable Neighbourhoods # (edition #/#), consulted on #-#-#.
Catálogo de Barrios Vulnerables de España # del Ministerio de Vivienda y Agenda Urbana (Observatorio de la Vulnerabilidad Urbana;=>Catalogue of Vulnerable Neighbourhoods of Spain # of the Ministry of Housing and Urban Agenda (Observatory of Urban Vulnerability;
Instituto Juan de Herrera, Universidad Politécnica de Madrid), con datos del Censo de Población y Viviendas #.=>Instituto Juan de Herrera, Universidad Politécnica de Madrid), with data from the # Population and Housing Census.
Contornos: unión de las secciones del Censo #; seccionado cedido por el Instituto Nacional de Estadística.=>Outlines: union of the census tracts of the # Census; census tract outlines provided by the Spanish National Statistics Institute (INE).
Seccionado cedido por el Instituto Nacional de Estadística.=>Census tract outlines provided by the Spanish National Statistics Institute (INE).
Plan local de intervención en zonas desfavorecidas #-# (aprobado en Junta de Gobierno Local el #-#-#; el anterior es de #)=>Local plan of action in disadvantaged areas #-# (approved by the Local Government Board on #-#-#; the previous one is from #)
Plan local de intervención en zonas desfavorecidas # (el anterior es de #)=>Local plan of action in disadvantaged areas # (the previous one is from #)
#.er Plan local de intervención en zonas desfavorecidas (firmado el #-#-#), anexo XIV=>Local plan of action in disadvantaged areas no. # (signed on #-#-#), annex XIV
Plan local de intervención en zonas desfavorecidas ERACIS+ #-#=>Local plan of action in disadvantaged areas ERACIS+ #-#
Plan local ERACIS #-# y reformulación ERACIS+ «@» (#-#-#).=>ERACIS local plan #-# and ERACIS+ reformulation “@” (#-#-#).
@ # y reformulación ERACIS+ (#-#-#);=>@ # and ERACIS+ reformulation (#-#-#);
@ I Plan (#-#-#) y II Plan #-#;=>@ 1st Plan (#-#-#) and 2nd Plan #-#;
@ II Plan #;=>@ 2nd Plan #;
Planes locales: @ #-#;=>Local plans: @ #-#;
El II Plan #-# (aportado el #-#-#) describe la zona con texto; el fichero no trae sus anexos # y #.=>The 2nd Plan #-# (supplied on #-#-#) describes the area in words; the file does not include its annexes # and #.
Intervención en zonas desfavorecidas (ERACIS), Acuerdo de # MES #, BOJA # de #-#-#; documento de la Estrategia, anexo de indicadores;=>Action in disadvantaged areas (ERACIS), Resolution of # MES #, BOJA # of #-#-#; document of the Strategy, annex of indicators;
Sin contorno: nombra la zona y da los datos de la entidad singular La Gangosa (# personas, nomenclátor #).=>No outline: it names the area and gives the data of the population entity La Gangosa (# people, # gazetteer).
Mapa y callejero del núcleo de @, entre las ramblas del Hornillo y del Artal; sin secciones.=>Map and street list of the built-up area of @, between the Hornillo and Artal watercourses; no census tracts.
La Diputación desistió de la convocatoria de #; la Orden de # le asigna la zona.=>The Provincial Council withdrew from the # call; the Order of # assigns the area to it.
Límites descritos con texto (río, vía férrea, carreteras, cerro, puerto); sin secciones ni calles.=>Boundaries described in words (river, railway, roads, hill, harbour); no census tracts or streets.
Orden de # MES #, BOJA extraordinario # de #-#-#, anexo I (ERACIS+);=>Order of # MES #, BOJA special issue # of #-#-#, annex I (ERACIS+);
Acuerdo de # MES #, BOJA # de #-#-# (vigencia);=>Resolution of # MES #, BOJA # of #-#-# (period in force);
Estrategia Regional Andaluza para la Cohesión e Inclusión Social.=>Andalusian Regional Strategy for Social Cohesion and Inclusion.
INE, callejero del censo electoral a #-#-# (caj_esp_#.zip, TRAM.D#.G#).=>INE, street directory of the electoral roll on #-#-# (caj_esp_#.zip, TRAM.D#.G#).
Documentos aportados por el responsable el #-#-#.=>Documents supplied by the author on #-#-#.
Consultado el #-#-#.=>Consulted on #-#-#.
Delimitación en la fuente=>Boundaries in the source
Paso a secciones=>From area to census tracts
Control de población=>Population check
Lista de secciones=>List of census tracts
Queda fuera: franjas de # (entre Menéndez Pelayo y Zorrilla) y # (junto a la iglesia) dentro del contorno, minoritarias en su sección.=>Left out: strips of # (between Menéndez Pelayo and Zorrilla) and # (next to the church) inside the outline, a minority in their census tract.
Queda fuera: la sección incluye también Pujaire, Ruescas y El Nazareno.=>Left out: the census tract also includes Pujaire, Ruescas and El Nazareno.
Queda fuera: parte en la zona de # secciones de la lista en las que es minoritaria.=>Left out: the part of the area in # census tracts of the list where it is a minority.
Zona ERACIS @: lista del I Plan (#): # de # habitantes de la sección en la zona (# %).=>ERACIS area @: list of the 1st Plan (#): # of # inhabitants of the census tract in the area (# %).
Zona ERACIS @: callejero: # % de los tramos en Pampanico y Tarambana.=>ERACIS area @: street directory: # % of the street sections in Pampanico and Tarambana.
La lista es de # y se aplica al seccionado de #: las # secciones conservan su código.=>The list is from # and is applied to the # census tract map: the # census tracts keep their code.
Padrón continuo, tabla #, suma de secciones.=>Padrón, table #, sum of census tracts.
Padrón continuo, tabla #, suma de secciones, seccionado de #.=>Padrón, table #, sum of census tracts, # census tract map.
Padrón continuo, tabla #, seccionado de # con contornos corregidos=>Padrón, table #, # census tract map with corrected outlines
Censo Anual de Población, tabla #, suma de secciones, seccionado de #.=>Annual Population Census, table #, sum of census tracts, # census tract map.
Censo de Población y Viviendas #, tabla a medida.=>Population and Housing Census #, custom table.
Elecciones (Ministerio del Interior), agregado propio.=>Elections (Ministry of the Interior), own aggregate.
Directorio de empresas y establecimientos=>Directory of companies and establishments
@ no figura en el seccionado de este año.=>@ does not appear in this year’s census tract map.
Tabla desplazable:=>Scrollable table:
Hogares y residencia (Censo #)=>Households and residence (# Census)
Compara municipios: las mudanzas dentro del mismo municipio no cuentan.=>It compares municipalities: moves within the same municipality do not count.
Ocupados por ocupación, rama y situación (# y más años)=>Employed people by occupation, industry and status (aged # and over)
Agregado calculado por la página, no publicado por el INE.=>Aggregate calculated by the page, not published by the INE.
El mapa y el ranking muestran sus # municipios.=>The map and the ranking show its # municipalities.
Códigos separados por comas, espacios o saltos de línea=>Codes separated by commas, spaces or line breaks
Mapa para elegir unidades: un clic añade o quita=>Map to choose units: one click adds or removes
Elige unidades en el mapa o en la lista.=>Choose units on the map or in the list.
#: código nuevo en el seccionado de #=>#: new code in the census tract map of #
Fuentes, comprobaciones y cautelas=>Sources, checks and cautions
Desplegar todos los apartados=>Open all the sections
Plegar todos los apartados=>Close all the sections
Ingresos, desigualdad y umbrales=>Income, inequality and thresholds
@ es el # % de la provincia=>@ is # % of the province
@ es el # % de @=>@ is # % of @
Agregado sin valor: la fuente no la publica=>Aggregate with no value: the source does not publish it
Un recuento absoluto no se pinta en coropleta.=>An absolute count is not drawn as a choropleth.
El ranking sí ordena el número de inmuebles.=>The ranking does order the number of properties.
El ranking sí ordena el número.=>The ranking does order the number.
# ediciones, de MES # a MES #.=># editions, from MES # to MES #.
Tramos fijos Generales #-Generales #, para comparar periodos=>Fixed classes General #-General #, to compare periods
Por lugar de nacimiento=>By place of birth
Por nacionalidad=>By nationality
Por sector=>By sector
Relación con la actividad (# y más años)=>Activity status (aged # and over)
Temporalidad y lugar de trabajo (Censo de #)=>Temporary work and place of work (# Census)
Nivel de formación (# y más años)=>Level of education (aged # and over)
Formación por sexo y país de nacimiento=>Education by sex and country of birth
Actividad por sexo y país de nacimiento=>Activity by sex and country of birth
Régimen de tenencia de las viviendas principales=>Tenure of main homes
Apartados de Método=>Sections of Methods
Nombres de lugar=>Place names
Buscar por calle=>Search by street
Casado de códigos=>Matching of codes
Clases del mapa=>Map classes
Año de llegada=>Year of arrival
Estudios y actividad=>Education and activity
Vivienda (Censo #)=>Housing (# Census)
Fuentes del IECA=>IECA sources
Tabla de fuentes=>Table of sources
Referencia de diseño=>Design reference
Territorio aproximado en # a #.=>Approximate territory in # to #.
#, sin dato:=>#, no data:
Electores: censo electoral de Generales #.=>Electors: electoral roll of General #.
Evolución, Generales # a Generales #=>Trend, General # to General #
Generales # a Generales #=>General # to General #
Índices por nacionalidad=>Indices by nationality
Índices por nacimiento=>Indices by birth
Sin valor exacto de la zona=>No exact value for the area
Sin valor exacto del barrio=>No exact value for the neighbourhood
Añadir los municipios de una comarca=>Add the municipalities of a comarca
Añadir por nombre o código=>Add by name or code
Añadir los códigos=>Add the codes
Pegar una lista de códigos=>Paste a list of codes
Tabla de agregados de la zona=>Table of aggregates of the area
Agregados de la zona=>Aggregates of the area
Unidades de la zona=>Units of the area
Sin dato en el fichero=>No data in the file
Tipo de edificio y antigüedad=>Type and age of building
Año del Atlas de renta=>Year of the Income Atlas
Año del Censo=>Year of the Census
Sin evolución para @.=>No series for @.
Menos de # veces=>Less than # times
≤ # veces=>≤ # times
≥ # veces=>≥ # times
Cómo leer=>How to read it
Cómo se obtiene=>How it is obtained
Servicios sociales=>Social services
Partidos judiciales=>Judicial districts
Arciprestazgos=>Deaneries
Agregados=>Aggregates
Lectura=>Reading
Geometría:=>Geometry:
Tabla #=>Table #
Secciones=>Census tracts
Autonómicas (Parlamento de Andalucía)=>Regional (Parliament of Andalusia)
Generales (Congreso)=>General (Congress)
Generales (Senado)=>General (Senate)
Municipales=>Municipal
Europeas=>European
Trayectoria de su sección=>Trajectory of its census tract
Uso de las viviendas=>Use of dwellings
Hogares, edad y estudios=>Households, age and education
Sin población extranjera.=>No foreign population.
Tipo de elección=>Type of election
Participación y voto=>Turnout and vote
Pirámide de población=>Population pyramid
+# año=>+# year
Qué significa:=>What it means:
Empleo registrado=>Registered employment
Copiar códigos=>Copy codes
Resultado=>Result
Candidaturas=>Candidacies
Electores=>Electors
Elegir…=>Choose…
Vaciar=>Empty
Fuente distinta del Censo del INE de otros bloques: no se compara ni se encadena con él; en los grupos pequeños, una o dos personas más o menos cambian mucho el cociente de una sección.=>A different source from the INE Census of other blocks: it is neither compared nor chained with it; in small groups, one or two people more or fewer change the ratio of a census tract a lot.
Padrón municipal, # a #: fuente aparte, no se encadena con el Censo de # en adelante ni se compara con él.=>Municipal register (Padrón), # to #: a separate source, neither chained nor compared with the Census from # onwards.
El INE redondea al azar cada celda a un múltiplo de # en cada consulta: se publica una sola, archivada.=>The INE rounds each cell at random to a multiple of # in every query: a single one, kept on file, is published.
Repetida, el porcentaje de una sección suele cambiar décimas, y puntos si la base es pequeña.=>If repeated, the percentage of a census tract usually changes by tenths, and by points if the base is small.
El IECA sustituye por los percentiles # y # de Andalucía los valores extremos: esas secciones llevan «≤» o «≥» y no entran en tramos ni medias.=>The IECA replaces extreme values with percentiles # and # of Andalusia: those census tracts carry “≤” or “≥” and do not enter classes or means.
Censo, relación con la actividad a # MES de la población de # y más años, con las categorías del INE.=>Census, activity status on # MES of the population aged # and over, with the categories of the INE.
El Censo Anual se elabora con registros administrativos: su tasa de paro no es la de la Encuesta de Población Activa, que es una encuesta con otra definición, y no se comparan entre sí.=>The Annual Census is built from administrative registers: its unemployment rate is not that of the Labour Force Survey (EPA), which is a survey with another definition, and they are not compared with each other.
Solo personas jurídicas (sin autónomos).=>Legal entities only (no self-employed).
Solo recuentos.=>Counts only.
Por país de nacimiento, no por nacionalidad: el INE cuenta en España a las personas nacidas en los antiguos territorios españoles.=>By country of birth, not by nationality: the INE counts under Spain the people born in the former Spanish territories.
Censo, ocupados de # y más años a # MES.=>Census, employed people aged # and over on # MES.
Cuenta personas según su ocupación, rama o situación principal: no es la afiliación a la Seguridad Social (Empleo y pensiones, IECA) ni la Encuesta de Población Activa, y no se compara con ellas.=>It counts people by their main occupation, industry or status: it is neither Social Security registration (Employment and pensions, IECA) nor the Labour Force Survey, and is not compared with them.
Menos de # inmuebles: oculto.=>Fewer than # properties: hidden.
Todos los años usan el seccionado de #: la serie se refiere siempre al mismo territorio.=>All the years use the # census tract map: the series always refers to the same territory.
Todos los años usan el seccionado de #.=>All the years use the # census tract map.
Clasificación propia, no oficial, salvo en el municipio: la regla que Eurostat aplica a los municipios, aplicada aquí a cada unidad con la malla DEGURBA y la malla de población de # m del IECA, con los contornos Secciones_# del INE.=>Own classification, not official, except for the municipality: the rule that Eurostat applies to municipalities, applied here to each unit with the DEGURBA grid and the # m population grid of the IECA, with the Secciones_# outlines of the INE.
La población de cada celda se reparte por superficie.=>The population of each cell is shared out by area.
Fecha de la malla, #: inferida, pendiente de confirmar con el IECA.=>Date of the grid, #: inferred, yet to be confirmed with the IECA.
El INE suprime las secciones con menos de # viviendas para proteger el secreto estadístico: la leyenda las cuenta como ocultas.=>The INE removes census tracts with fewer than # dwellings to protect statistical confidentiality: the legend counts them as hidden.
El INE suprime las secciones con menos de # hogares para proteger el secreto estadístico: la leyenda las cuenta como ocultas.=>The INE removes census tracts with fewer than # households to protect statistical confidentiality: the legend counts them as hidden.
El INE suprime las secciones con menos de # personas para proteger el secreto estadístico: la leyenda las cuenta como ocultas.=>The INE removes census tracts with fewer than # people to protect statistical confidentiality: the legend counts them as hidden.
El INE suprime las secciones con menos de # ocupados para proteger el secreto estadístico: la leyenda las cuenta como ocultas.=>The INE removes census tracts with fewer than # employed people to protect statistical confidentiality: the legend counts them as hidden.
Sección y distrito llevan el contorno del seccionado con el que casa cada edición: el de # (MES # a MES #) y el de # (MES # a MES #).=>Census tract and district carry the outline of the census tract map that matches each edition: that of # (MES # to MES #) and that of # (MES # to MES #).
Censo, tabla #, y Padrón, tabla #: relación entre el lugar de nacimiento y el de residencia.=>Census, table #, and Padrón, table #: relation between place of birth and place of residence.
De # a # los recuentos del Censo son los mismos que publica el IECA (SIMA).=>From # to # the Census counts are the same as those published by the IECA (SIMA).
Los nacidos en el extranjero no están aquí: su porcentaje es el del bloque Población (tabla #), que no incluye a los nacidos en antiguos territorios españoles.=>People born abroad are not here: their percentage is the one in the Population block (table #), which does not include those born in former Spanish territories.
Censo de Población y Viviendas #, viviendas familiares convencionales a # MES #.=>Population and Housing Census #, conventional family dwellings on # MES #.
El INE redondea al azar a múltiplos de # cada celda en cada consulta: se publica una consulta archivada y, repetida, la misma sección puede variar unas décimas.=>The INE rounds each cell at random to multiples of # in every query: one query, kept on file, is published and, if repeated, the same census tract may vary by a few tenths.
No se compara con la vivienda turística ni con los alquileres del Ministerio (SERPAVI).=>It is not compared with tourist dwellings or with the rents of the Ministry (SERPAVI).
Censo, # y más años con el nivel de formación alcanzado.=>Census, people aged # and over by level of education completed.
No es comparable con «Estudios superiores» de Empleo y pensiones (IECA), que se refiere a la población de # a # años: la población de # a # años, en parte aún estudiando, y la de # y más bajan aquí el porcentaje.=>It is not comparable with “Higher education” in Employment and pensions (IECA), which refers to the population aged # to #: people aged # to #, partly still studying, and those aged # and over lower the percentage here.
Valor oficial del IECA, con la metodología DEGURBA de Eurostat, en el municipio y la provincia.=>Official value of the IECA, with the DEGURBA methodology of Eurostat, for the municipality and the province.
Es una posición relativa: si toda la provincia mejora o empeora, el índice no lo recoge.=>It is a relative position: if the whole province improves or worsens, the index does not show it.
Léelo junto a los valores de renta, umbral del # % y desempleo de la unidad.=>Read it together with the values of income, # % threshold and unemployment of the unit.
El tipo depende del umbral de # puntos: con # puntos cambiaría de tipo # de # secciones y con # puntos # de # secciones.=>The type depends on the threshold of # points: with # points, # of # census tracts would change type, and with # points, # of # census tracts.
Estadística experimental del INE.=>Experimental statistics of the INE.
Clasificación oficial del IECA con la metodología DEGURBA de Eurostat.=>Official classification of the IECA with the DEGURBA methodology of Eurostat.
Clasificación oficial del IECA, solo de municipios enteros.=>Official classification of the IECA, only for whole municipalities.
No es la clasificación propia de este bloque.=>It is not the own classification of this block.
El establecimiento se cuenta donde está y la población donde reside: en secciones comerciales o de polígonos la cifra se dispara.=>The establishment is counted where it is and the population where it lives: in census tracts with shopping or industrial estates the figure soars.
No procede en @, segregada de @ en #: el INE cuenta como llegados de otro municipio a quienes ya vivían allí en #.=>Not applicable in @, split off from @ in #: the INE counts as arrivals from another municipality those who already lived there in #.
Recoge los traslados de #, el año de la pandemia: en la provincia son el # %, y los de #, el # % (INE, tabla #).=>It covers the moves of #, the year of the pandemic: in the province they are # %, and those of #, # % (INE, table #).
El INE lo toma de los registros laborales: es el lugar de trabajo registrado, que puede no ser aquel al que se acude cada día.=>The INE takes it from employment registers: it is the registered place of work, which may not be the one people go to every day.
El tramo del INE «después de #» se ensancha cada año: a # MES # recoge las llegadas de #; a # MES #, las de # a #.=>The INE class “after #” widens every year: on # MES # it covers the arrivals of #; on # MES #, those of # to #.
Su subida en la serie es en parte efecto de esa definición: no es una tasa anual de llegadas.=>Its rise in the series is partly an effect of that definition: it is not an annual rate of arrivals.
# no se ofrece porque el tramo está vacío por definición.=># is not offered because the class is empty by definition.
No equivale a población nacida en España: quien nació aquí y vivió en el extranjero tiene año de llegada y cuenta en su tramo.=>It is not the same as population born in Spain: those who were born here and lived abroad have a year of arrival and count in its class.
La diferencia compara la composición por edad de cada sexo además de su formación: donde hay más mujeres mayores, con menos estudios superiores en su generación, la diferencia baja.=>The difference compares the age make-up of each sex as well as its education: where there are more older women, with less higher education in their generation, the difference falls.
Un índice de segregación se calcula sobre las secciones de una unidad: no existe para la sección.=>A segregation index is calculated over the census tracts of a unit: it does not exist for the census tract.
Solo para unidades que son parte de un municipio (sección, distrito, barrio, zona de la capital, zona ERACIS y las zonas y arciprestazgos que no abarcan un municipio entero): compara cada una con su municipio.=>Only for units that are part of a municipality (census tract, district, neighbourhood, area of the city, ERACIS area and the areas and deaneries that do not cover a whole municipality): it compares each one with its municipality.
No se agrega: la fuente publica la mediana, sin los datos para combinarla.=>Not aggregated: the source publishes the median, without the data to combine it.
El IECA no lo publica por sección: el porcentaje de cada una, calculado con la malla, está en «Población por tipo de celda».=>The IECA does not publish it by census tract: the percentage of each one, calculated with the grid, is in “Population by type of cell”.
No se agrega: un índice encadenado no se combina sin las ponderaciones del INE.=>Not aggregated: a chained index is not combined without the weights of the INE.
El INE lo publica para la provincia, los municipios de más de # habitantes y los distritos de @ capital.=>The INE publishes it for the province, the municipalities with more than # inhabitants and the districts of the city of @.
La clase de los demás ámbitos, calculada con la misma regla, está en «Urbanización».=>The class of the other levels, calculated with the same rule, is in “Degree of urbanisation”.
No se agrega: es una mediana y el IECA no publica la distribución de los importes.=>Not aggregated: it is a median and the IECA does not publish the distribution of the amounts.
No se agrega: una mediana necesita las rentas individuales.=>Not aggregated: a median needs individual incomes.
No se agrega: una razón entre percentiles necesita las rentas individuales.=>Not aggregated: a ratio between percentiles needs individual incomes.
los establecimientos del sector=>the establishments of the sector
los establecimientos=>the establishments
las viviendas colectivas en alquiler=>rented flats
las viviendas unifamiliares en alquiler=>rented houses
las viviendas turísticas=>tourist dwellings
las plazas=>the places
El ranking sí ordena las plazas.=>The ranking does order the places.
Un recuento absoluto no se pinta en coropleta: el mapa muestra la participación.=>An absolute count is not drawn as a choropleth: the map shows the turnout.
El IECA publica el indicador solo por sección.=>The IECA publishes the indicator only by census tract.
Distrito, municipio, provincia y ámbitos propios: agregado propio y aproximado.=>District, municipality, province and own levels: own, approximate aggregate.
Padrón continuo hasta # y en #, Censo Anual los demás años, a # MES).=>Padrón up to # and in #, Annual Census in the other years, on # MES).
Las secciones con tope u oculto no entran; con menos del # % de la población de referencia no se publica, salvo como «≤» o «≥» cuando todas tienen dato o un tope del mismo signo.=>Census tracts with a cap or a hidden value do not enter; with less than # % of the reference population nothing is published, except as “≤” or “≥” when all of them have a value or a cap of the same sign.
Pertenencia: las secciones de cada año que componen el territorio de la unidad (construir/insumos/territorio_anual.json); la que cruza un límite va a la unidad donde vive la mayoría de su población.=>Membership: the census tracts of each year that make up the territory of the unit; one that crosses a boundary goes to the unit where most of its population lives.
Pertenencia: las secciones de # que componen el territorio de la unidad (construir/insumos/territorio_anual.json); la que cruza un límite va a la unidad donde vive la mayoría de su población.=>Membership: the census tracts of # that make up the territory of the unit; one that crosses a boundary goes to the unit where most of its population lives.
Sección, distrito, municipio y provincia con el valor de la consulta del INE para cada nivel.=>Census tract, district, municipality and province with the value of the INE query for each level.
Ámbitos propios: suma de los recuentos de sus municipios y secciones con dato, y porcentaje después de sumar, si esas unidades reúnen al menos el # % de la población del ámbito (Censo Anual, #).=>Own levels: sum of the counts of their municipalities and census tracts with data, and percentage after adding up, if those units hold at least # % of the population of the level (Annual Census, #).
Los centros de servicios sociales de la capital reparten las que comparten.=>The social services centres of the city share out the ones they have in common.
Los centros de servicios sociales de la capital reparten las secciones que comparten.=>The social services centres of the city share out the census tracts they have in common.
Distrito y ámbitos propios: agregado propio; la población de la malla de sus secciones de #, sumada por tipo de celda (construir/insumos/degurba_#.json), y la misma regla.=>District and own levels: own aggregate; the grid population of their # census tracts, added up by type of cell#~, and the same rule.
Distrito y ámbitos propios: agregado propio, la población de la malla de sus secciones de # que vive en ese tipo de celda entre el total (construir/insumos/degurba_#.json).=>District and own levels: own aggregate, the grid population of their # census tracts living in that type of cell divided by the total#~.
Cotas y ocultos fuera (regla #), con la población cubierta declarada (mínimo # %); por debajo, «≤» o «≥» si todas las unidades tienen dato o una cota del mismo signo.=>Bounds and hidden values left out (rule #), with the population covered stated (minimum # %); below that, “≤” or “≥” if all the units have a value or a bound of the same sign.
Ocultos y cotas fuera, con la población cubierta declarada (mínimo # %); por debajo, «≤» o «≥» si todas las unidades tienen dato o una cota del mismo signo.=>Hidden values and bounds left out, with the population covered stated (minimum # %); below that, “≤” or “≥” if all the units have a value or a bound of the same sign.
Cotas y ocultos fuera (regla #), con la cobertura del ponderador declarada (mínimo # %); por debajo, «≤» o «≥» si todas las unidades tienen dato o una cota del mismo signo.=>Bounds and hidden values left out (rule #), with the coverage of the weight stated (minimum # %); below that, “≤” or “≥” if all the units have a value or a bound of the same sign.
Control: la misma fórmula aplicada a las secciones reproduce el valor que publica el INE para el municipio con la precisión del redondeo (atlas-agregados/control_municipal.json).=>Check: the same formula applied to the census tracts gives the value that the INE publishes for the municipality, to the precision of rounding.
Municipio y provincia: valor que publica el INE.=>Municipality and province: value published by the INE.
Municipio y provincia: valor que publica el IECA.=>Municipality and province: value published by the IECA.
Municipio y provincia: el valor que publica el IECA (dgmau).=>Municipality and province: the value published by the IECA.
Municipio y provincia: el valor que publica el IECA (dgmcu).=>Municipality and province: the value published by the IECA.
Municipio y provincia: el valor que publica el IECA (dgmru).=>Municipality and province: the value published by the IECA.
Control: la población de las secciones sumadas tiene que ser la de cpob para la unidad y el año.=>Check: the population of the census tracts added up has to be that of the Census for the unit and the year.
Control: la población de las secciones sumadas tiene que ser la de cpob.=>Check: the population of the census tracts added up has to be that of the Census.
Control: la población de las secciones sumadas tiene que ser la de cpob #.=>Check: the population of the census tracts added up has to be that of the # Census.
Redondeo a # decimal.=>Rounded to # decimal place.
Municipio: la clase que publica el IECA (dgm#); la misma cuenta desde las secciones da la misma en los #.=>Municipality: the class published by the IECA (level #); the same calculation from the census tracts gives the same class in all #.
La provincia, que el IECA no clasifica, como los demás ámbitos.=>The province, which the IECA does not classify, like the other levels.
Recuentos sumados desde las secciones a todos los niveles; los porcentajes, después de sumar.=>Counts added up from the census tracts to all the levels; percentages, after adding up.
Recuentos sumados desde las secciones a todos los niveles; porcentajes y tasas, después de sumar.=>Counts added up from the census tracts to all the levels; percentages and rates, after adding up.
Recuentos sumados por unidad y cociente después de sumar; municipio y provincia con el valor del INE.=>Counts added up by unit and ratio after adding up; municipality and province with the value of the INE.
Copiado de xr#Tesp.json, que es el mismo dato.=>Copied from the breakdown by nationality#~, which is the same value.
Copiado de xr#Text.json, que es el mismo dato.=>Copied from the breakdown by nationality#~, which is the same value.
Agregado propio: suma de los inmuebles de los municipios (o de las secciones, en los ámbitos que parten un municipio; los centros de servicios sociales de la capital reparten las que comparten y se redondean).=>Own aggregate: sum of the properties of the municipalities (or of the census tracts, at the levels that split a municipality; the social services centres of the city share out the ones they have in common, and the result is rounded).
Una celda en blanco cuenta como cero: así, en todos los años, las secciones suman su distrito, los distritos su municipio y los municipios la provincia que publica el Ministerio; se comprueba en cada actualización.=>A blank cell counts as zero: in this way, in every year, the census tracts add up to their district, the districts to their municipality and the municipalities to the province published by the Ministry; this is checked in every update.
Barrio de @ capital: agregado propio de sus secciones enteras (plano «Zonas @», Wikimedia Commons, georreferenciado sobre el seccionado de #; fuera del plano, unidades periféricas por entidad singular del callejero del INE a # MES #).=>Neighbourhood of the city of @: own aggregate of its whole census tracts (plan “Zonas @”, Wikimedia Commons, georeferenced on the # census tract map; outside the plan, outlying units by population entity of the INE street directory on # MES #).
Mismas reglas que comarca, arciprestazgo y zona de la capital; en cada periodo, con las secciones de su seccionado que componen el mismo territorio (la que cruza un límite va a la unidad donde vive la mayoría de su población).=>Same rules as comarca, deanery and city area; in each period, with the census tracts of its map that make up the same territory (one that crosses a boundary goes to the unit where most of its population lives).
Mismas reglas que los barrios; en cada periodo, con las secciones de su seccionado que componen el mismo territorio (la que cruza un límite va a la unidad donde vive la mayoría de su población).=>Same rules as the neighbourhoods; in each period, with the census tracts of its map that make up the same territory (one that crosses a boundary goes to the unit where most of its population lives).
Centros de @ capital (P#): las # secciones de # y #, y en los demás años las de su seccionado, con las cuotas de las que ocupan su territorio; las # mixtas se prorratean por cuota de superficie y las # sin zona en la fuente van a @.=>Centres of the city of @ (P#): the # census tracts of # and #, and in the other years those of its map, with the shares of the ones that occupy their territory; the # mixed ones are apportioned by share of area and the # with no zone in the source go to @.
Recuentos por peso; porcentajes y medias después de sumar.=>Counts by weight; percentages and means after adding up.
Valores aproximados.=>Approximate values.
Comarca, provincia y arciprestazgo (municipios enteros más las secciones de los municipios repartidos, asignadas por su entidad singular principal): recuentos sumados; porcentajes y medias ponderados por población (tamaño del hogar y % de hogares unipersonales, por número de hogares = población / tamaño medio del hogar).=>Comarca, province and deanery (whole municipalities plus the census tracts of the municipalities that are split, assigned by their main population entity): counts added up; percentages and means weighted by population (household size and % of one-person households, by number of households = population / mean household size).
Comarca, provincia y arciprestazgo, # a #: media de los municipios (o de las secciones de los municipios repartidos entre arciprestazgos) ponderada por el número de hogares (población / tamaño medio del hogar) del mismo año (tabla #).=>Comarca, province and deanery, # to #: mean of the municipalities (or of the census tracts of the municipalities split between deaneries) weighted by the number of households (population / mean household size) of the same year (table #).
Comarca, provincia y arciprestazgo, # a #: media de los municipios (o de las secciones de los municipios repartidos entre arciprestazgos) ponderada por la población del mismo año (tabla #).=>Comarca, province and deanery, # to #: mean of the municipalities (or of the census tracts of the municipalities split between deaneries) weighted by the population of the same year (table #).
Distrito de atención primaria y zona básica de salud: las mismas reglas que comarca y arciprestazgo, sobre sus municipios enteros (Orden de # MES #, Anexo I, y Orden de # MES #);=>Primary care district and basic health zone: the same rules as comarca and deanery, over their whole municipalities (Order of # MES #, Annex I, and Order of # MES #);
@, que no figura en ninguna, va en la zona de @ y el distrito @ según la ficha de su consultorio en el SAS (asignación posterior a la orden).=>@, which appears in neither, goes in the zone of @ and the district @ according to the page of its surgery in the Andalusian Health Service (assignment later than the order).
Distrito de atención primaria y zona básica de salud: suma de los recuentos de sus municipios enteros; los porcentajes se calculan después de sumar; densidad sobre la suma de superficies municipales.=>Primary care district and basic health zone: sum of the counts of their whole municipalities; percentages are calculated after adding up; density over the sum of the municipal areas.
Distrito, comarca y arciprestazgo: suma de recuentos de las unidades publicadas; los porcentajes se calculan después de sumar.=>District, comarca and deanery: sum of counts of the published units; percentages are calculated after adding up.
Partido judicial: suma de los recuentos de sus municipios; los porcentajes se calculan después de sumar.=>Judicial district: sum of the counts of its municipalities; percentages are calculated after adding up.
Partido judicial: las mismas reglas que comarca (municipios enteros).=>Judicial district: the same rules as comarca (whole municipalities).
Recuentos sumados; medias por persona ponderadas por la población y por hogar por los hogares del mismo año; ocultos y cotas fuera, con cobertura mínima del # % de la población; por debajo, «≤» o «≥» si todas las unidades tienen dato o una cota del mismo signo.=>Counts added up; means per person weighted by the population and per household by the households of the same year; hidden values and bounds left out, with a minimum coverage of # % of the population; below that, “≤” or “≥” if all the units have a value or a bound of the same sign.
Media de las secciones ponderada por la población (INE:=>Mean of the census tracts weighted by the population (INE:
Media de las secciones ponderada por la población de # a # años (INE:=>Mean of the census tracts weighted by the population aged # to # (INE:
Media de las secciones ponderada por la población de # y más años (INE:=>Mean of the census tracts weighted by the population aged # and over (INE:
Media de las secciones ponderada por la superficie habitada: población entre la densidad (INE:=>Mean of the census tracts weighted by the inhabited area: population divided by density (INE:
Media de las secciones ponderada por las personas activas: población de # a # años por la tasa de actividad registrada (INE:=>Mean of the census tracts weighted by the labour force: population aged # to # times the registered activity rate (INE:
Media de las secciones ponderada por las personas de # y más años que cobran alguna pensión contributiva: población de esa edad por el índice de cobertura (INE:=>Mean of the census tracts weighted by the people aged # and over who receive a contributory pension: population of that age times the coverage index (INE:
Media de las secciones ponderada por las personas desempleadas: población de # a # años por las tasas de actividad y de desempleo registradas (INE:=>Mean of the census tracts weighted by the unemployed: population aged # to # times the registered activity and unemployment rates (INE:
Media de las secciones ponderada por los hombres con estudios superiores: población de # a # años por su porcentaje con estudios superiores, repartida según el índice (INE:=>Mean of the census tracts weighted by the men with higher education: population aged # to # times its percentage with higher education, split according to the index (INE:
Media de las secciones ponderada por los pensionistas: población de # a # años por la tasa de empleo registrado, entre los afiliados por pensionista (INE:=>Mean of the census tracts weighted by the pensioners: population aged # to # times the registered employment rate, divided by contributors per pensioner (INE:
Una mediana no se agrega: se calcula con la población de la unidad por grupos quinquenales de edad (INE:=>A median is not aggregated: it is calculated with the population of the unit by five-year age groups (INE:
Padrón continuo hasta # y en #, Censo Anual los demás años), interpolando dentro del grupo en el que cae, en años cumplidos.=>Padrón up to # and in #, Annual Census in the other years), interpolating within the group where it falls, in completed years.
Las mismas viviendas turísticas que vtn, sumadas igual.=>The same tourist dwellings as in their own indicator, added up in the same way.
En los barrios, las zonas de la capital y las zonas ERACIS, entre la superficie de sus secciones enteras en el seccionado de la edición, que en varias incluye monte, puerto, rambla o suelo rústico.=>In the neighbourhoods, the city areas and the ERACIS areas, divided by the area of their whole census tracts on the map of the edition, which in several includes hills, harbour, watercourse or rural land.
Demás ámbitos: agregado propio, suma de las plazas entre suma de las viviendas turísticas de sus municipios o, si parten un municipio, de las secciones que componen su territorio en el seccionado de la edición.=>Other levels: own aggregate, sum of the places divided by sum of the tourist dwellings of their municipalities or, if they split a municipality, of the census tracts that make up their territory on the map of the edition.
Demás ámbitos: agregado propio, suma de sus municipios o, si parten un municipio, de las secciones que componen su territorio en el seccionado de la edición.=>Other levels: own aggregate, sum of their municipalities or, if they split a municipality, of the census tracts that make up their territory on the map of the edition.
Demás ámbitos: derivado, viviendas turísticas de la unidad entre sus viviendas familiares, por #.=>Other levels: derived, tourist dwellings of the unit divided by its family dwellings, times #.
Desde MES #, las del Censo de # (consulta a medida del INE, la del bloque Vivienda); antes, las del Censo de # por municipio (tabla #mun#), así que los ámbitos que parten un municipio no lo tienen.=>From MES #, those of the # Census (custom INE query, the one of the Housing block); before, those of the # Census by municipality (table #mun#), so the levels that split a municipality do not have it.
Una unidad con el porcentaje oculto no entra (regla #), con la cobertura de población declarada (mínimo # %).=>A unit with a hidden percentage does not enter (rule #), with the population coverage stated (minimum # %).
No se agrega: el índice de un ámbito no sale de los de sus partes sin las ponderaciones del INE; cada nivel lleva el valor que publica el INE.=>Not aggregated: the index of a level cannot be obtained from those of its parts without the weights of the INE; each level carries the value published by the INE.
Los cuatro niveles son valores publicados.=>The four levels are published values.
No se mezcla con los totales municipales del Directorio en BADEA, que incluyen personas físicas.=>It is not mixed with the municipal totals of the Directory in BADEA, which include natural persons.
Solo unidades con # o más secciones en el seccionado del año y # o más personas del grupo.=>Only units with # or more census tracts on the map of the year and # or more people of the group.
Sección, municipio y provincia con el valor del INE; distrito y ámbitos propios, suma de los recuentos de sus secciones (agregado propio), y porcentaje después de sumar.=>Census tract, municipality and province with the value of the INE; district and own levels, sum of the counts of their census tracts (own aggregate), and percentage after adding up.
Suma de los recuentos de las secciones de cada unidad en el seccionado del año.=>Sum of the counts of the census tracts of each unit on the map of the year.
Todos los niveles con los valores de los tres indicadores en cada uno: los que publica la fuente en sección, distrito y municipio, y el agregado propio en los demás.=>All the levels with the values of the three indicators in each one: those published by the source for census tract, district and municipality, and the own aggregate in the others.
Zona de la capital: aproximación por secciones (cada sección entera a su zona principal en la tabla puente); mismas reglas que comarca y arciprestazgo; en cada periodo, con las secciones de su seccionado que componen el mismo territorio (la que cruza un límite va a la unidad donde vive la mayoría de su población).=>City area: approximation by census tract (each census tract whole to its main area in the bridging table); same rules as comarca and deanery; in each period, with the census tracts of its map that make up the same territory (one that crosses a boundary goes to the unit where most of its population lives).
Zona desfavorecida de la ERACIS (Junta de Andalucía): agregado propio de sus secciones enteras del seccionado de #, reconstruidas desde el plan local de cada municipio (barrios del atlas en @ capital, lista de secciones en @, mapas y callejero del INE en el resto).=>ERACIS disadvantaged area (Regional Government of Andalusia): own aggregate of its whole census tracts of the # map, reconstructed from the local plan of each municipality (neighbourhoods of the atlas in the city of @, list of census tracts in @, maps and INE street directory in the rest).
Área y zona básica de servicios sociales: las mismas reglas que comarca y arciprestazgo.=>Social services area and basic social services zone: the same rules as comarca and deanery.
Zonas de municipios enteros y áreas: municipios; zonas de @ capital: sus secciones asignadas con la tabla puente del Ayuntamiento (seccionado #) y, en los demás años, las del seccionado de ese año que ocupan el mismo territorio.=>Zones of whole municipalities and areas: municipalities; zones of the city of @: their census tracts assigned with the bridging table of the City Council (# census tract map) and, in the other years, those of the map of that year that occupy the same territory.
Área y zona básica de servicios sociales: suma de recuentos de sus municipios o, en @ capital, de sus secciones asignadas con la tabla puente (seccionado #) y, en los demás años, las del seccionado de ese año que ocupan el mismo territorio; los porcentajes se calculan después de sumar.=>Social services area and basic social services zone: sum of counts of their municipalities or, in the city of @, of their census tracts assigned with the bridging table (# census tract map) and, in the other years, those of the map of that year that occupy the same territory; percentages are calculated after adding up.
Recientes=>Recent
Sin unidad intermedia=>No unit in between
No disponible.=>Not available.
· unidad actual=>· current unit
Ninguna unidad=>No unit
Notas de la unidad=>Notes on the unit
PNOA máxima actualidad · Sentinel-# verano #, datos Copernicus modificados · © IGN=>PNOA latest imagery · Sentinel-# summer #, modified Copernicus data · © IGN
Sentinel-# verano #, datos Copernicus modificados · © IGN=>Sentinel-# summer #, modified Copernicus data · © IGN
Sentinel-#, verano de #, hasta # m por píxel.=>Sentinel-#, summer #, up to # m per pixel.
Contiene datos Copernicus Sentinel-# modificados, © Instituto Geográfico Nacional.=>Contains modified Copernicus Sentinel-# data, © Instituto Geográfico Nacional.
PNOA máxima actualidad cedido por © Instituto Geográfico Nacional, hasta # m por píxel; con menos zoom, Sentinel-# de verano de # (datos Copernicus modificados, © IGN).=>PNOA latest imagery provided by © Instituto Geográfico Nacional, up to # m per pixel; at lower zoom, Sentinel-# of summer # (modified Copernicus data, © IGN).
El relleno del mapa se pinta al # % de opacidad para dejar ver la imagen, así que sus colores se mezclan con ella; la leyenda los muestra opacos.=>The map fill is drawn at # % opacity so that the imagery can be seen, so its colours blend with it; the legend shows them opaque.
Enlace de esta vista copiado.=>Link to this view copied.
Enlace de esta vista en atlasalmeria.es copiado.=>Link to this view on atlasalmeria.es copied.
El navegador no permitió copiar.=>The browser did not allow copying.
Dirección de esta vista:=>Address of this view:
El navegador no permitió descargar el fichero; usa «Copiar».=>The browser did not allow the file to be downloaded; use “Copy”.
El navegador no permitió crear la imagen del mapa.=>The browser did not allow the map image to be created.
El navegador no permitió crear la imagen.=>The browser did not allow the image to be created.
Imagen de esta vista para guardar o copiar=>Image of this view to save or copy
Para guardarla: clic derecho sobre la imagen y «Guardar imagen como…» (en el móvil, mantenla pulsada).=>To save it: right-click on the image and “Save image as…” (on a phone, press and hold it).
Copiar imagen=>Copy image
Quitar la imagen=>Remove the image
Imagen copiada: se puede pegar en un documento.=>Image copied: it can be pasted into a document.
El navegador no permitió copiar la imagen; guárdala con el menú del botón derecho.=>The browser did not allow the image to be copied; save it with the right-click menu.
Imprimir o descargar (abre atlasalmeria.es)=>Print or download (opens atlasalmeria.es)
# filas copiadas, listas para pegar en una hoja de cálculo.=># rows copied, ready to paste into a spreadsheet.
Fuentes, tablas y fechas de consulta: pie de la página y pestaña Método.=>Sources, tables and dates of consultation: foot of the page and Method tab.
Fuentes, tablas y fechas de consulta: pestaña Método.=>Sources, tables and dates of consultation: Method tab.
Ocultar la tabla=>Hide the table
Estado=>Status
Tramo del mapa=>Map class
Dato publicado=>Published value
Leyenda.=>Legend.
Clasificación.=>Classification.
Las cotas en la clase extrema van en su extremo; las demás cotas, los ocultos y los que no tienen dato, al final.=>Bounds in the extreme class go at their end; the other bounds, the hidden values and those with no data, last.
Fuera de tramos=>Outside the classes
Otras categorías=>Other categories
Empate=>Tie
Clases=>Classes
Volver a quintiles=>Back to quintiles
Cortes, de # a #, separados por «;»=>Breaks, from # to #, separated by “;”
Cortes, de # a #, separados por «;», con el #=>Breaks, from # to #, separated by “;”, including #
Las cotas no cuentan.=>Bounds do not count.
Escala divergente: solo los quintiles simétricos o cortes manuales con el #.=>Diverging scale: only symmetric quintiles or manual breaks that include #.
Se mantiene el método anterior.=>The previous method is kept.
Se vuelve a los quintiles.=>It goes back to quintiles.
escribe entre # y # cortes=>enter between # and # breaks
algún corte no es un número=>some break is not a number
los cortes deben ir de menor a mayor, sin repetir=>breaks must go from lowest to highest, without repeats
no hay valores publicados=>there are no published values
en una escala divergente los cortes deben incluir el #=>on a diverging scale the breaks must include #
sin valores publicados=>no published values
Para acercar o alejar, separa o junta dos dedos sobre el mapa; los botones + y − funcionan siempre.=>To zoom in or out, spread or pinch two fingers on the map; the + and − buttons always work.
Dos unidades con las mismas personas de este grupo pueden verse distintas solo porque una tiene más habitantes.=>Two units with the same people of this group can look different only because one has more inhabitants.
Ver solo las # más altas y las # más bajas=>Show only the # highest and the # lowest
Ver solo el recuento=>Show only the count
Ver la unidad=>Show the unit
Ver las # unidades=>Show the # units
Ninguna unidad llega a la población mínima elegida.=>No unit reaches the minimum population chosen.
Sin unidades con valor publicado.=>No units with a published value.
Sin unidades con categoría publicada.=>No units with a published category.
Unidades por categoría=>Units by category
Categoría=>Category
Porcentaje=>Percentage
Es la cota del INE para su única sección=>It is the INE bound for its only census tract
Es la cota del IECA para su única sección=>It is the IECA bound for its only census tract
Es la cota del INE para su única unidad.=>It is the INE bound for its only unit.
Sin dato en este ámbito=>No data at this level
Zona vacía.=>The area is empty.
Nada nuevo que añadir.=>Nothing new to add.
# unidad añadida.=># unit added.
# unidades añadidas.=># units added.
# código copiado.=># code copied.
# códigos copiados.=># codes copied.
sin agregado=>no aggregate
sin valor=>no value
no se agrega=>not aggregated
Suma de los recuentos; el Censo no tiene secreto estadístico.=>Sum of the counts; the Census has no statistical suppression.
Población sumada entre la superficie de la zona.=>Population added up, divided by the area of the zone.
Cociente de los recuentos del Censo, después de sumarlos.=>Ratio of the Census counts, after adding them up.
El navegador no permitió copiar: estos son los códigos, selecciónalos a mano:=>The browser did not allow copying: these are the codes, select them by hand:
Este navegador no deja guardar: la zona se perderá al cerrar la página.=>This browser does not allow saving: the area will be lost when the page is closed.
Copia los códigos para conservarla.=>Copy the codes to keep it.
Añadir las secciones de un municipio=>Add the census tracts of a municipality
Ninguna sección del seccionado de # tiene dentro de la zona a la mayoría de su población.=>No census tract of the # map has most of its population inside the area.
Un recuento se suma; un porcentaje o una media por persona se pondera por la población del mismo año, y el de la población española o extranjera, por la de ese grupo; una media por hogar, por el número de hogares (población entre tamaño medio del hogar); el peso de cada fuente de ingreso, por la renta bruta total (renta bruta media por persona por población).=>A count is added up; a percentage or a mean per person is weighted by the population of the same year, and that of the Spanish or foreign population, by that of the group; a mean per household, by the number of households (population divided by mean household size); the share of each source of income, by total gross income (mean gross income per person times population).
Las unidades con cota u oculto quedan fuera y el agregado declara la parte que cubre; por debajo del # % no hay valor, salvo si todas las unidades tienen dato o una cota del mismo signo: entonces el agregado es una cota y lleva «≤» o «≥».=>Units with a bound or a hidden value are left out and the aggregate states the part it covers; below # % there is no value, unless all the units have a value or a bound of the same sign: then the aggregate is a bound and carries “≤” or “≥”.
Los porcentajes del Censo son el cociente de los recuentos sumados.=>The percentages of the Census are the ratio of the counts added up.
Las secciones se eligen sobre el seccionado de #; en los demás años se usan las de su seccionado, y la que cruza el límite de la zona entra si la mayoría de su población vive dentro.=>The census tracts are chosen on the # map; in the other years those of its map are used, and one that crosses the boundary of the area enters if most of its population lives inside.
La superficie es la de las secciones enteras, que puede incluir monte, puerto, rambla o suelo rústico.=>The area is that of the whole census tracts, which may include hills, harbour, watercourse or rural land.
Medianas, Gini y P#/P# no se agregan.=>Medians, Gini and P#/P# are not aggregated.
Cerrar la búsqueda por calle=>Close the street search
Escribe la vía y, si quieres, el número del portal.=>Enter the street and, if you like, the door number.
La sección sale del Callejero del Censo Electoral del INE (MES #), que asigna cada tramo de numeración de una vía a una sección del seccionado de #, el que dibuja el mapa.=>The census tract comes from the INE Electoral Roll Street Directory (MES #), which assigns each range of numbers of a street to a census tract of the # map, the one drawn here.
La búsqueda se hace en esta página: la dirección no se envía a ningún sitio.=>The search is done on this page: the address is not sent anywhere.
Vía (sin el tipo: «Real», «Mar», «Federico García Lorca»)=>Street (without its type: “Real”, “Mar”, “Federico García Lorca”)
Número=>Number
Buscar=>Search
Municipio (todos)=>Municipality (all)
Todos los municipios=>All the municipalities
Escribe el nombre de la vía.=>Enter the name of the street.
El número debe ser un número de portal (por ejemplo, #) o «s/n».=>The number must be a door number (for example, #) or “s/n” (no number).
Esta vía solo tiene tramos sin numeración en el callejero.=>This street only has stretches without numbers in the directory.
sin numeración=>no numbers
El número cae en tramos de secciones distintas que el INE separa por la letra del portal (por ejemplo, # A y # B): elige la que corresponda.=>The number falls in ranges of different census tracts that the INE separates by the letter of the door (for example, # A and # B): choose the right one.
El número cae en más de una sección: el callejero repite el tramo en varias.=>The number falls in more than one census tract: the directory repeats the range in several.
La vía cruza # secciones; escribe el número para saber cuál.=>The street crosses # census tracts; enter the number to find out which one.
Prueba con una palabra del nombre o sin el tipo de vía.=>Try one word of the name or leave out the type of street.
El callejero asigna tramos de numeración a secciones; un portal concreto puede no existir aunque su número caiga en un tramo.=>The directory assigns ranges of numbers to census tracts; a particular door may not exist even if its number falls in a range.
Sin un periodo común en la misma fuente=>No common period in the same source
Categorías: no se restan=>Categories: they are not subtracted
Recuento: sin una referencia común para dar el peso=>Count: no common reference to give the share
Iguales=>Equal
igual=>the same
No encuentro esa unidad: elige una de la lista.=>That unit cannot be found: choose one from the list.
Es la unidad elegida: elige otra.=>That is the unit already chosen: choose another.
Cargando los datos de las dos unidades…=>Loading the data of the two units…
Una variable de categorías no tiene línea de evolución: la categoría de cada unidad, periodo a periodo, está en el mapa y en «Unidades por categoría».=>A categorical variable has no trend line: the category of each unit, period by period, is on the map and in “Units by category”.
Grupos tal como los publica el INE.=>Groups as published by the INE.
Países tal como los publica el INE; «Otros países» es el resto de cada continente.=>Countries as published by the INE; “Other countries” is the rest of each continent.
Desde #, el Censo da menos países por separado.=>Since #, the Census gives fewer countries separately.
Datos de la pirámide=>Data of the pyramid
No se ofrece=>Not offered
Ningún ámbito inferior tiene dato.=>No lower level has data.
Se muestra la última vista.=>The last view is shown.
La serie de la sección sigue a su código: su contorno ha podido cambiar entre años.=>The series of the census tract follows its code: its outline may have changed between years.
Para ver la tendencia, mejor los años de antes y de después.=>To see the trend, the years before and after are better.
Una condición está incompleta y no se aplica=>One condition is incomplete and is not applied
Una condición está incompleta y no se aplica.=>One condition is incomplete and is not applied.
# condiciones están incompletas y no se aplican.=># conditions are incomplete and are not applied.
Informe del barrio=>Report on the neighbourhood
Informe de la zona ERACIS=>Report on the ERACIS area
Voto válido=>Valid vote
voto válido=>valid vote
Mismo territorio=>Same territory
Página #=>Page #
Añadir=>Add
Aceptar=>OK
Cancelar=>Cancel
Bloques=>Blocks
no calculable: contorno distinto del de # o unidad nueva: no se compara con su pasado=>not calculable: outline different from that of # or new unit: it is not compared with its past
no calculable: menos de # habitantes en #=>not calculable: fewer than # inhabitants in #
no procede: # personas del grupo (mínimo #)=>not applicable: # people in the group (minimum #)
no procede: la unidad tiene una sola sección en el seccionado del año, y el índice compara secciones entre sí=>not applicable: the unit has a single census tract on the map of the year, and the index compares census tracts with each other
sin valor: sin valores publicados suficientes en alguna de las dos ventanas: las cotas del INE y los topes del IECA no entran=>no value: not enough published values in one of the two windows: INE bounds and IECA caps do not enter
Agregado sin valor: sin valores publicados suficientes en alguna de las dos ventanas: las cotas del INE y los topes del IECA no entran=>Aggregate with no value: not enough published values in one of the two windows: INE bounds and IECA caps do not enter
Índice propio de nivel y trayectoria=>Own index of level and trajectory
Índice propio=>Own index
malla DEGURBA=>DEGURBA grid
DEGURBA del IECA=>DEGURBA of the IECA
Agregado propio (IECA, malla DEGURBA)=>Own aggregate (IECA, DEGURBA grid)
Índice propio de nivel y trayectoria, tablas #, # y EPABRA.=>Own index of level and trajectory, tables #, # and EPABRA.
Índice propio de nivel y trayectoria, tablas #, # y EPABRA, seccionado de #.=>Own index of level and trajectory, tables #, # and EPABRA, # census tract map.
Viviendas turísticas (INE), tablas # y #.=>Tourist dwellings (INE), tables # and #.
DEGURBA del IECA, a # MES #, agregado propio.=>DEGURBA of the IECA, on # MES #, own aggregate.
DEGURBA del IECA, a # MES #.=>DEGURBA of the IECA, on # MES #.
Categorías del fichero: las ocho primeras, en el orden del fichero, llevan cada una su color y su trama; el resto se junta en «otras» y los empates van aparte, con su propia trama.=>Categories of the file: the first eight, in the order of the file, each carry their own colour and hatching; the rest are grouped as “others” and ties go separately, with their own hatching.
Clasificación propia=>Own classification
Clasificación oficial del municipio (IECA)=>Official classification of the municipality (IECA)
Población por tipo de celda=>Population by type of cell
Población por tipo de celda según el IECA=>Population by type of cell according to the IECA
SIMA, explotación del Padrón municipal=>SIMA, based on the municipal register (Padrón)
Suma de secciones (IECA, SIMA (Padrón))=>Sum of census tracts (IECA, SIMA (Padrón))
SIMA (Padrón)=>SIMA (Padrón)
SIMA, explotación del Padrón municipal, consultas #, #, #, #, #, #, #, #, #, #, suma de secciones.=>SIMA, based on the municipal register (Padrón), queries #, #, #, #, #, #, #, #, #, #, sum of census tracts.
SIMA, explotación del Padrón municipal, consultas #, #, #, #, #, #, #, #, #, #, seccionado de #.=>SIMA, based on the municipal register (Padrón), queries #, #, #, #, #, #, #, #, #, #, # census tract map.
Tope del IECA=>IECA cap
Territorio aproximado con el seccionado de #: el # % de la población contada vive fuera=>Approximate territory with the census tract map of #: # % of the population counted lives outside
Territorio aproximado con el seccionado de #: el # % de la población contada vive fuera y falta el # % de la propia=>Approximate territory with the census tract map of #: # % of the population counted lives outside and # % of its own is missing
Más en otros ámbitos=>More at other levels
los electores=>the electors
Elecciones (SIEL, Junta de Andalucía)=>Elections (SIEL, Regional Government of Andalusia)
Elecciones (SIEL, Junta de Andalucía), agregado propio.=>Elections (SIEL, Regional Government of Andalusia), own aggregate.
Elecciones (SIEL, Junta de Andalucía), seccionado de #.=>Elections (SIEL, Regional Government of Andalusia), # census tract map.
Sección, distrito y municipio con el valor que da la consulta del INE para cada nivel (una consulta archivada por nivel); provincia, la fila Total de la consulta de secciones.=>Census tract, district and municipality with the value given by the INE query for each level (one query kept on file per level); province, the Total row of the census tract query.
Ámbitos propios: suma de los recuentos de sus secciones y porcentaje después de sumar.=>Own levels: sum of the counts of their census tracts and percentage after adding up.
Recuentos sumados por unidad y cociente después de sumar; municipio y provincia con el valor del INE; distrito y ámbitos propios, suma de sus secciones (agregado propio).=>Counts added up by unit and ratio after adding up; municipality and province with the INE value; district and own levels, sum of their census tracts (own aggregate).
sin valor: el agregado de la renta media por hogar de la unidad cubre menos del # % de su población=>no value: the aggregate of mean income per household of the unit covers less than # % of its population
Agregado sin valor: el agregado de la renta media por hogar de la unidad cubre menos del # % de su población=>Aggregate with no value: the aggregate of mean income per household of the unit covers less than # % of its population
no procede: la unidad no es una parte de un municipio=>not applicable: the unit is not part of a municipality
Suma de los recuentos de las secciones de cada unidad; los cocientes y los índices, después de sumar.=>Sum of the counts of the census tracts of each unit; ratios and indices, after adding up.
En el municipio, la suma es el recuento que publica el INE (tablas #, #, # y #).=>In the municipality, the sum is the count published by the INE (tables #, #, # and #).
En los ámbitos que parten un municipio, las secciones de cada año que componen su territorio; la que cruza el límite va a la unidad donde vive la mayoría de su población.=>At the levels that split a municipality, the census tracts of each year that make up their territory; one that crosses the boundary goes to the unit where most of its population lives.
Padrón continuo, tablas # y #, agregado propio.=>Padrón, tables # and #, own aggregate.
Padrón continuo, tablas # y #.=>Padrón, tables # and #.
Padrón continuo, tablas # y #, seccionado de #.=>Padrón, tables # and #, # census tract map.
fuera de la ordenación=>outside the ranking
oculto por secreto estadístico=>hidden by statistical confidentiality
INE, Atlas de distribución de renta de los hogares=>INE, Household Income Distribution Atlas
INE, Censo Anual de Población=>INE, Annual Population Census
INE, estadística experimental de viviendas turísticas=>INE, experimental statistics on tourist dwellings
Cs=>Cs
Cs:=>Cs:
Más País=>Más País
puntos=>points
Ciudad (zona densamente poblada)=>City (densely populated area)
Localidad (zona de densidad intermedia)=>Town (intermediate density area)
Zona rural (escasamente poblada)=>Rural area (thinly populated)
Ciudad=>City
Localidad densa=>Dense town
Localidad semidensa=>Semi-dense town
Zona periurbana=>Peri-urban area
Aldea=>Village
Zona rural dispersa=>Dispersed rural area
Zona mayoritariamente deshabitada=>Mostly uninhabited area
Zona de densidad intermedia=>Intermediate density area
Zona rural=>Rural area
Tercio bajo y bajando=>Bottom third and falling
Tercio bajo sin cambio=>Bottom third, no change
Entra en el tercio bajo=>Enters the bottom third
Baja de posición=>Falls in position
Sin cambio de posición=>No change of position
Sube de posición=>Rises in position
Sube desde el tercio bajo=>Rises from the bottom third
`;
// las ayudas «?» y el glosario (datos/glosario.json y dos niveles de datos/unidades.json), por su identificador: id=>título=>texto
const GLOE=`
atlas=>Atlas (ADRH)=>Household Income Distribution Atlas of the INE (Atlas de distribución de renta de los hogares): income, demographic indicators and thresholds by census tract, district and municipality. Income of year t; population in family dwellings on 1 January of t+1, without institutional households.
censo=>Annual Population Census=>INE statistic with the resident population on 1 January, by sex, age, nationality and country of birth.
padron=>Municipal register (Padrón continuo)=>INE statistic with the population registered in the municipalities on 1 January, by sex, age, nationality and place of birth. It ended with the 2022 data. Here it gives the years that neither the Atlas nor the Census has, and it is not chained with them.
seccionado=>Census tract map (seccionado)=>The map of census tracts of a year. The Atlas of year t goes with the map of year t+1, because its population is that of 1 January of t+1; the Census on 1 January of year t, with that of year t.
contorno_corregido=>Corrected outline=>In fourteen groups of census tracts, the INE map of some year gives a code an outline that is not its own. The Atlas, the Padrón and the elections, which count by code, are drawn with that of a later map; the other sources, with that of the INE.
agregado_propio=>Own aggregate=>Value that the page calculates from those published by the source, with the rule in the table of sources; the source does not publish it.
unidad_consumo=>Consumption unit=>Modified OECD scale: 1 for the first adult, 0.5 for each other member aged 14 or over and 0.3 for each child under 14. Household income is divided by those units.
mediana=>Median=>Value that leaves half of the population below it and the other half above.
gini=>Gini index=>Income inequality from 0 to 100: 0 if everyone has the same income, 100 if one person has it all. The Atlas calculates it without the lowest and the highest 1.5 % of incomes.
p8020=>P80/P20 ratio=>Ratio between the income that leaves 80 % of the population below it and the one that leaves 20 % below it.
cota=>Bound (≤ or ≥)=>Limit that the INE publishes instead of the value: the real value is equal or lower (≤), or equal or higher (≥). In an own aggregate, the bound is deduced from those of its units.
oculto=>Hidden=>Value that the INE does not publish because of statistical confidentiality.
no_calculable=>Not calculable=>Ratio whose denominator is 0.
base_pequena=>Small base=>Unit with fewer than {base} inhabitants: its value can change a lot from one year to the next.
renta_bruta=>Gross income=>Sum of income from work, from movable capital, from renting property, from economic activities and other income, before taxes and social contributions.
renta_neta=>Net income=>Gross income minus income tax, wealth tax and the social contributions of employees and the unemployed.
fuentes_ingreso=>Sources of income=>Share of each source in the mean gross income of the unit, in percentage. The five sources of the INE cover all income: wages, pensions, unemployment benefits, other benefits and other income.
renta_relativa=>Income relative to the municipality=>Mean net income per household of the unit divided by that of its municipality, times 100: 100 is the same as the municipality; 50, half.
umbral_fijo=>Fixed income threshold=>Percentage of the population with an income per consumption unit below €5,000, €7,500 or €10,000.
umbral_relativo=>Relative income threshold=>Percentage of the population with an income per consumption unit below 40, 50 or 60 % of the median, or above 140, 160 or 200 %. Since the 2023 edition of the Atlas, the reference median is the national one.
cruces=>Breakdowns by sex, age and nationality=>Breakdown of an income threshold by sex, by age (under 18, 18 to 64 and 65 and over) or by nationality (Spanish or foreign), and of sex with age or with nationality.
brecha_pobreza=>Relative poverty gap=>Percentage below 60 % of the median in one group minus that in another (foreign minus Spanish nationals; women minus men aged 18 to 64), in points. Positive: the first group has more people below.
demografia_atlas=>Demographic indicators of the Atlas=>The INE builds them with the Annual Population Census for the same units as income: population, mean age, under 18, 65 and over, mean household size, one-person households and Spanish population.
densidad=>Population density=>Population divided by the area of the unit in the census tract map that matches the data, in inhabitants per km². It is the gross density: it counts all the area, including land with no dwellings.
indice_envejecimiento=>Ageing index=>Population aged 65 and over divided by that aged 0 to 14, times 100.
tasa_dependencia=>Dependency ratio=>Population aged 0 to 14 and 65 and over divided by that aged 15 to 64, times 100.
razon_masculinidad=>Sex ratio=>Men divided by women, times 100.
nacionalidad=>Nationality=>Nationality of the person in the Census or in the Padrón, Spanish or foreign, by country or continent. It is not the place of birth.
lugar_nacimiento=>Place of birth=>Municipality, province, region, country or continent where the person was born, according to the Census or the Padrón. It is not the nationality.
anio_llegada=>Year of arrival in Spain=>Five Census groups that add up to the population, by year of arrival in Spain. The group “after 2020” grows wider every year: it is not an annual rate of arrivals.
nacionalidad_sima=>Nationality by country (IECA)=>People with that nationality divided by the population, times 100: Census by census tract since 2021 and Padrón from 2011 to 2020 (IECA, SIMA). The two sources are not chained.
disimilitud=>Dissimilarity index=>Share of a group that would have to move to another census tract to be distributed like the other group, from 0 to 1 (Duncan and Duncan, 1955). Only in units with 2 or more census tracts and 100 or more people of the group.
aislamiento=>Isolation index=>Mean proportion of the group in the census tract where a person of the group lives, from 0 to 1 (Lieberson); it is read against the share of the group in the unit.
cociente_localizacion=>Location quotient=>Percentage of the group in the unit divided by that of its municipality: 1 is the same as the municipality; 2, double.
nivel_formacion=>Educational attainment (Census)=>Level of education attained by the population aged 15 and over, with the categories of the INE. It is not comparable with “Higher education” of the IECA, which measures the population aged 25 to 64.
actividad_censo=>Activity status (Census)=>Employed, unemployed and inactive people aged 16 and over on 1 January, from administrative records. Activity rate: employed plus unemployed divided by the total; unemployment rate: unemployed divided by employed plus unemployed. It is not the Labour Force Survey.
ocupados_censo=>Occupation, industry and employment status (Census)=>Employed people aged 16 and over on 1 January by occupation, industry (CNAE-09) or employment status. It is neither Social Security registration nor the Labour Force Survey.
epabra=>EPABRA (IECA)=>Population Statistics of Andalusia Based on Administrative Records: indicators by census tract on 1 January, published without numerator or denominator. Registered employment counts registrations, not people.
tope_ieca=>IECA cap (≤ or ≥)=>The IECA replaces extreme values with the 0.5 and 99.5 percentiles of Andalusia: those census tracts carry “≤” or “≥” and do not enter classes or means.
trayectoria=>Index of level and trajectory=>Position of the unit, from 0 to 100, among the census tracts of the province in net income per person, population below 60 % of the median and registered unemployment; it compares 2015-2017 with 2022-2024. It is a relative position.
cpv21=>Population and Housing Census 2021=>INE census on 1 January 2021. Households, marital status, residence and dwellings by census tract come from custom queries, in which the INE rounds each cell at random to multiples of 3.
hogar=>Household=>People who live in the same family dwelling, according to the 2021 Census (INE). They are classified by size and by the age, sex and relationship of their members.
estado_civil=>Marital status=>Legal status of the person regarding marriage (INE). Someone who lives with another person without having married counts with their legal status. Population aged 16 and over.
residencia_anterior=>Previous residence=>Compares the municipality of residence on 1 January 2021 with that of ten years or one year earlier. Moves within the same municipality do not count.
empleo_temporal=>Temporary employment (2021 Census)=>Employees with a temporary job divided by all employees, permanent or temporary. It does not include the self-employed.
lugar_trabajo=>Registered workplace=>Workplace that appears in the records, in relation to the municipality of residence (INE). It may not be the one the person goes to every day.
superficie_vivienda=>Size of the dwelling=>Usable floor area, measured inside the outer walls, without basements, attics, storage rooms or open terraces (INE). Per occupant: usable area divided by the members of the household.
edificio_vivienda=>Type of building and year of construction=>Data of the building where each family dwelling of the 2021 Census is, main or not. Single-family: in a residential building with only one dwelling.
vivienda_principal=>Main and non-main dwelling=>Conventional family dwellings of the 2021 Census. Non-main: second home or vacant. Main dwellings are divided by type of tenure: owned, rented or other.
vivienda_turistica=>Tourist dwellings (INE)=>Experimental statistic of the INE with tourist dwellings and their bed places, from the census tract to the province, in several editions a year since August 2020. The percentage changes census in August 2023: the one before is not compared with the one after.
alquiler_serpavi=>Rents (SERPAVI)=>Median rent of main homes let by individuals (income tax and cadastre), from the Ministry of Housing and Urban Agenda. With fewer than 10 properties it is not published.
degurba=>Degree of urbanisation (DEGURBA)=>Eurostat classification on a statistical grid: urban centre, urban cluster or rural cells by density, contiguity and size. By municipality it is the official one of the IECA; at the other levels, an own classification with the same rule.
establecimientos=>Directory of establishments (IECA)=>Establishments of legal entities (without the self-employed) in the IECA Directory on 1 January 2024, counted in the census tract that contains them. It is an own aggregate.
sima=>SIMA (IECA)=>Multi-territorial Information System of Andalusia, of the IECA: nationality by country comes from it.
elecciones=>Election results=>Official counts by polling station (Ministry of the Interior; regional elections, Regional Government of Andalusia) summed by census tract and by level.
participacion=>Turnout and abstention=>Turnout: people who voted divided by registered voters, times 100. Abstention: registered voters minus people who voted, divided by registered voters, times 100.
voto_valido=>Valid votes=>Blank votes plus votes for party lists. The vote for each list and the blank vote are measured over them; the invalid vote, over those who voted.
censo_electoral=>Registered voters=>Voters on the register of the election, without absent residents abroad (CERA).
fuerza_votada=>Party with most votes=>Party list with most votes in the unit. If two or more tie at the top, the unit is marked as a tie.
suma_secciones=>Sum of census tracts=>Value that the page obtains by adding the counts of the census tracts of the unit, because the source does not publish it for that level.
sin_dato=>No data=>The source has no value for that unit and year in the file loaded. It is neither a zero nor a hidden value.
no_procede=>Not applicable=>The indicator does not apply to the unit: for example, a segregation index where there is only one census tract, or bed places per dwelling where there are no tourist dwellings. It does not enter rankings or counts.
cobertura_95=>Aggregate with no value, for lack of coverage=>An own aggregate is only published if the units with a published value cover at least 95 % of its population; bounds and hidden values do not enter. If they do not reach it, it carries “≤” or “≥” when all of them have a value or a bound of the same sign.
ipva=>Housing Rental Price Index (INE)=>INE index that measures how the price of dwellings rented as main homes changes, from tax sources; base 2015 = 100. It measures how much the price has risen since 2015, not which one is more expensive.
falacia_ecologica=>Ecological fallacy=>Attributing to each person what has only been measured in their area. That a census tract has the lowest mean income does not say how much each neighbour earns, and that two maps look alike does not prove that the two traits coincide in the same people.
unidad_espacial=>Effect of the spatial unit=>The same data give a different map depending on the areas into which they are divided: from census tracts to districts or municipalities, the extremes, the ranks and the relationship between two indicators change. Also called MAUP (modifiable areal unit problem).
seccion=>Census tract=>The smallest territorial unit of these statistics. Each municipality is divided into census tracts; the INE publishes the map of each year, and the outline of a census tract can change from one year to the next.
distrito=>Census district=>Group of census tracts of the same municipality.
`;
const D=new Map(TXT.trim().split('\n').map(l=>{const i=l.indexOf('=>');return [l.slice(0,i),l.slice(i+2)]}));
const MESE={enero:'January',febrero:'February',marzo:'March',abril:'April',mayo:'May',junio:'June',julio:'July',agosto:'August',septiembre:'September',octubre:'October',noviembre:'November',diciembre:'December',
 'Ene.':'Jan','Feb.':'Feb','Mar.':'Mar','Abr.':'Apr','May.':'May','Jun.':'Jun','Jul.':'Jul','Ago.':'Aug','Sep.':'Sep','Oct.':'Oct','Nov.':'Nov','Dic.':'Dec','abr.':'Apr','nov.':'Nov'};
const PAIS={Marruecos:'Morocco',Rumanía:'Romania','Reino Unido':'the United Kingdom',Senegal:'Senegal',Colombia:'Colombia',Perú:'Peru',Mali:'Mali',Malí:'Mali',Ecuador:'Ecuador',Rusia:'Russia',Argentina:'Argentina',Ucrania:'Ukraine',Venezuela:'Venezuela',Italia:'Italy',Bulgaria:'Bulgaria',Lituania:'Lithuania',Alemania:'Germany',Bélgica:'Belgium','Guinea Bissau':'Guinea-Bissau',Francia:'France',Gambia:'the Gambia',Pakistán:'Pakistan',Ghana:'Ghana','Países Bajos':'the Netherlands',China:'China',Argelia:'Algeria',Mauritania:'Mauritania',España:'Spain',Portugal:'Portugal',Polonia:'Poland',Cuba:'Cuba',Bolivia:'Bolivia',Paraguay:'Paraguay',Uruguay:'Uruguay',Brasil:'Brazil',Chile:'Chile','República Dominicana':'the Dominican Republic',Honduras:'Honduras',Nicaragua:'Nicaragua',Nigeria:'Nigeria',Guinea:'Guinea','Guinea Ecuatorial':'Equatorial Guinea',India:'India',Bangladesh:'Bangladesh',Filipinas:'the Philippines',Andorra:'Andorra',Noruega:'Norway',Suiza:'Switzerland',Dinamarca:'Denmark',Irlanda:'Ireland',Suecia:'Sweden',Finlandia:'Finland',Austria:'Austria',Grecia:'Greece',Hungría:'Hungary',Moldavia:'Moldova',Georgia:'Georgia',Armenia:'Armenia','Estados Unidos de América':'the United States of America','Estados Unidos':'the United States',México:'Mexico','Costa de Marfil':'Côte d’Ivoire',Camerún:'Cameroon',Europa:'Europe',África:'Africa',América:'the Americas',Asia:'Asia',Oceanía:'Oceania'};
// cada nivel, en singular y en plural
const NIVE={provincia:['province','provinces'],municipio:['municipality','municipalities'],'distrito censal':['census district','census districts'],'sección censal':['census tract','census tracts'],comarca:['comarca','comarcas'],arciprestazgo:['deanery','deaneries'],'área de servicios sociales':['social services area','social services areas'],'zona básica de servicios sociales':['basic social services zone','basic social services zones'],'zona de la capital':['city area','city areas'],'partido judicial':['judicial district','judicial districts'],'distrito de atención primaria':['primary care district','primary care districts'],'zona básica de salud':['basic health zone','basic health zones'],'barrio de la capital':['neighbourhood of the city','neighbourhoods of the city'],'zona desfavorecida (ERACIS)':['disadvantaged area (ERACIS)','ERACIS disadvantaged areas'],'zona ERACIS':['ERACIS area','ERACIS areas'],barrio:['neighbourhood','neighbourhoods'],distrito:['district','districts'],sección:['census tract','census tracts']};
const PLUR={provincias:1,municipios:'municipio','distritos censales':'distrito censal','secciones censales':'sección censal',comarcas:'comarca',arciprestazgos:'arciprestazgo','áreas de servicios sociales':'área de servicios sociales','zonas básicas de servicios sociales':'zona básica de servicios sociales','zonas de la capital':'zona de la capital','partidos judiciales':'partido judicial','distritos de atención primaria':'distrito de atención primaria','zonas básicas de salud':'zona básica de salud','barrios de la capital':'barrio de la capital','zonas desfavorecidas de la ERACIS':'zona desfavorecida (ERACIS)',distritos:'distrito',secciones:'sección',barrios:'barrio','zonas ERACIS':'zona ERACIS',unidades:'u'};
const sing=x=>NIVE[x[0].toLowerCase()+x.slice(1)]?.[0],plur=x=>{x=x[0].toLowerCase()+x.slice(1);return x==='unidades'?'units':NIVE[PLUR[x]]?.[1]},may1=t=>t[0].toUpperCase()+t.slice(1);
const ori=x=>x[0]==='@'?x:T(x); // un nombre de lugar se queda como está
// una fuente entre paréntesis: «Atlas», «Padrón, suma de secciones», «INE, viviendas turísticas»…
const fte=x=>{const t=D.get(x);if(t)return t;const p=x.split(', ').map(y=>D.get(y)||(/^[A-Z]+$/.test(y)?y:null));return p.every(Boolean)?p.join(', '):null};
// los indicadores, en minúscula para ir dentro de una frase; las siglas se respetan
const min1=t=>/^(P#|[A-Z]{2}|Spanish|Moroccan|African|European|Social Security|Census (?!tract|district))/.test(t)?t:t[0].toLowerCase()+t.slice(1);
// lo que va detrás de «En 2024, el indicador de tal sitio…»: piezas separadas por comas y puntos y coma
const COL=[[/^es (.+)$/,m=>{const v=val(m[1]);return v&&`is ${v}`}],[/^un # % superior (?:al|a la) de la provincia$/,()=>'# % higher than in the province'],[/^un # % inferior (?:al|a la) de la provincia$/,()=>'# % lower than in the province'],
 [/^# puntos por (encima|debajo) (?:del|de la) de la provincia$/,m=>`# points ${m[1]==='encima'?'above':'below'} the province`],[/^(#(?: años)?(?: .+)?) por (encima|debajo) (?:del|de la) de la provincia$/,m=>{const v=val(m[1]);return v&&`${v} ${m[2]==='encima'?'above':'below'} the province`}],
 [/^igual que (?:la provincia|el de la provincia|la de la provincia)$/,()=>'the same as in the province'],[/^el # % de la provincia$/,()=>'# % of the province'],[/^menos del # % de la provincia$/,()=>'less than # % of the province'],
 [/^puesto # de # (.+)$/,m=>{const p=plur(m[1]);return p&&`rank # of # ${p}`}],[/^puestos #–# de # (.+)$/,m=>{const p=plur(m[1]);return p&&`ranks #–# of # ${p}`}],
 [/^empatad[oa] con otra unidad con el mismo valor publicado$/,()=>'tied with another unit with the same published value'],[/^empatad[oa] con otras # unidades con el mismo valor publicado$/,()=>'tied with # other units with the same published value'],
 [/^empatad[oa] con otra unidad (?:acotada por el (?:INE|IECA)|con cota)$/,()=>'tied with another bounded unit'],[/^empatad[oa] con otras # unidades (?:acotadas por el (?:INE|IECA)|con cota)$/,()=>'tied with # other bounded units'],
 [/^empatad[oa] con otras # unidades acotadas por el (INE|IECA) y # unidades con el valor publicado igual al borde$/,m=>`tied with # other units bounded by the ${m[1]} and # units whose published value equals the limit`],
 [/^(?:está )?ocult[oa] por secreto estadístico$/,()=>'is hidden by statistical confidentiality'],[/^no es calculable: sin población de # a # años$/,()=>'cannot be calculated: no population aged # to #'],[/^no tiene dato en el fichero$/,()=>'has no data in the file'],
 [/^la provincia no tiene valor comparable porque este indicador no se agrega$/,()=>'the province has no comparable value because this indicator is not aggregated'],[/^la provincia no tiene valor comparable (?:ese año|en ese periodo) \(sin dato\)$/,()=>'the province has no comparable value in that period (no data)'],[/^(?:no tiene valor|no procede): (.+)$/,m=>T((/^no p/.test(m[0])?'no procede: ':'sin valor: ')+m[1])?.replace(/^no value/,'has no value').replace(/^not applicable/,'is not applicable')],
 [/^es (?:el único|la única) (.+) con valor$/,m=>{const s=sing(m[1]);return s&&`it is the only ${s} with a value`}]];
function val(x){let c='';x=x.replace(/ \(cota (?:del INE|del IECA|del agregado): no se calcula diferencia\)$/,y=>{c=/agregado/.test(y)?' (aggregate bound: no difference is calculated)':` (${/IECA/.test(y)?'IECA':'INE'} bound: no difference is calculated)`;return ''});
 const m=/^([≤≥] |[+−])?#(?: (.+))?$/.exec(x);if(!m){const y=x.replace(/^(?:un |la candidatura )/,''),t=D.get(y);return t||/^\p{Lu}/u.test(y)?(t||y)+c:null}
 if(!m[2])return (m[1]||'')+'#'+c;const u=/^[%€]/.test(m[2])&&m[2].length<2?m[2]:D.get(m[2]);return u?`${m[1]||''}# ${u}${c}`:null}
// un trozo de frase detrás de otro: se corta en cada «, » o «; » que abra una pieza conocida
function cola(x){const o=[];let r=x;while(r){let ok=false;const c=[...r.matchAll(/([,;]) /g)].map(m=>m.index).concat(r.length).reverse();for(const i of c){const p=r.slice(0,i);for(const [q,f] of COL){const m=q.exec(p),t=m&&f(m);if(t){o.push(t);if(i<r.length)o.push(r[i]+' ');r=r.slice(i+2);ok=true;break}}if(ok)break}if(!ok)return null}return o.join('')}
// la unidad, con su preposición: «de @», «del barrio @», «de la sección censal @»
const SITIO=[[/^(?:de|en) @/,()=>'in @'],[/^(?:de|en) la provincia de @/,()=>'in the province of @'],[/^(?:del|en el) distrito censal # de @/,()=>'in census district # of @'],[/^(?:del|en el|de la|en la) (.+?) (?:de )?@/,m=>{const s=sing(m[1]);return s&&`in ${/^(comarca)/.test(s)?'the ':''}${s} @`}]];
// «la renta neta media por persona», «el porcentaje de…»: cómo nombra js/bloques.js cada indicador en sus frases, con su nombre inglés
// el nombre de un indicador es un rótulo («Population born in Africa»); dentro de la frase pide artículo o un sustantivo
const GRAM=[[/^the (.+) as a share of income$/,'the share of $1 in total income'],[/^the (women per man|tourist dwellings per km²)/,'the number of $1'],[/^(the percentage of )under (#) years$/,'$1the population under $2'],[/^(the percentage of )((?:(?:Spanish-born|foreign-born) )?population )/,'$1the $2'],
 [/^(the percentage of )employed (in|population) /,(m,a,b)=>`${a}employed people ${b==='in'?'in ':''}`],[/^(the percentage of )self-employed$/,'$1self-employed people'],[/^(the percentage of )long-term registered unemployed$/,'$1the registered unemployed who are long-term unemployed']];
// los umbrales de renta por grupos: el grupo va delante, como en español, porque el porcentaje es sobre ese grupo y no sobre toda la población
const UMB=/^el porcentaje de (?:la |los |las )?(población|hombres|mujeres)( menor(?:es)? de # años| de # a # años| de # y más años|(?: de nacionalidad)? española|(?: de nacionalidad)? extranjera)?(?: con ingresos por unidad de consumo)? (bajo|sobre) (el # % de la mediana|# €)$/;
const umbE=u=>{const m=UMB.exec(u);if(!m)return null;const g={'población':'population',hombres:'men',mujeres:'women'}[m[1]],q=m[2]||'',n=/española/.test(q)?'Spanish':/extranjera/.test(q)?'foreign':'',ad=n&&!/nacionalidad/.test(q);
 return `the percentage of ${m[1]==='población'?'the ':''}${ad?n+' ':''}${g}${n?ad?'':` of ${n} nationality`:/menor/.test(q)?' under #':/ a /.test(q)?' aged # to #':q?' aged # and over':''} with an income per consumption unit ${m[3]==='bajo'?'below':'above'} ${/%/.test(m[4])?'# % of the median':'# €'}`};
let SUJM=null;const sujs=()=>SUJM??=typeof sujeto!=='function'?[]:Object.keys(IND).map(k=>{const U=norma(sujeto(k)[0]),I=norma(IND[k].t),u=U.q,sin=x=>x.replace(/ \([^()]*#[^()]*\)|[:,][^:,]*#.*$| between [^,]*#.*$/g,'');let t=umbE(u),c=I.c;if(t)return [u,t];t=T(I.q);if(!t)return null;
 if(c.length!==U.c.length){t=sin(t);if(t.includes('#'))return null;c=[]} // «índice de ancianidad (85 y más…)»: en la frase va sin la aclaración
 if(c.join()!==U.c.join())return null;t=min1(t); // si el nombre no dice las mismas cifras en el mismo orden, la frase se queda en español
 t=(/^el porcentaje de/.test(u)&&!/^(?:share|percentage|[^ ]* ?rate)\b/i.test(t)?'the percentage of ':/^el número de/.test(u)&&!/^number/i.test(t)?'the number of ':'the ')+t;
 for(const [r,x] of GRAM)t=t.replace(r,x);return [u,t]}).filter(Boolean).sort((a,b)=>b[0].length-a[0].length);
function frase(q){const m=/^En (MES #|#|las elecciones (?:generales|municipales|al Senado|al Parlamento de Andalucía|al Parlamento Europeo) del? (?:# )?(?:MES )?#), (.+)\.$/.exec(q);if(!m)return null;const cu=m[1].replace(/^las elecciones (.+?) del? /,(x,y)=>({generales:'the general election of ',municipales:'the municipal elections of ','al Senado':'the Senate election of ','al Parlamento de Andalucía':'the election to the Parliament of Andalusia of ','al Parlamento Europeo':'the election to the European Parliament of '})[y]);
 for(const [su,en] of sujs()){if(!m[2].startsWith(su))continue;let r=m[2].slice(su.length);if(!/^,? /.test(r))continue;r=r.replace(/^,? /,'');let d=null;const nv=/^no tiene valor para (?:la |el )?(.+)$/.exec(r);if(nv){const c=conten(nv[1]);if(c)return `In ${cu}, ${en} has no value for ${c}.`}
  for(const [x,f] of SITIO){const k=x.exec(r);if(k){d=f(k);if(d){r=r.slice(k[0].length).replace(/^,? /,'');break}}}if(!d)continue;const t=cola(r);if(t)return `In ${cu}, ${en} ${d} ${t}.`}return null}
// un periodo: un año, un mes o una convocatoria
const CONV={Generales:'General',Senado:'Senate','Autonómicas':'Regional',Municipales:'Municipal',Europeas:'European'},PERX='(?:(?:Generales|Senado|Autonómicas|Municipales|Europeas) )?(?:MES )?#';
const perE=x=>{const m=/^(?:(Generales|Senado|Autonómicas|Municipales|Europeas) )?((?:MES )?#)$/.exec(x);return m&&`${m[1]?CONV[m[1]]+' ':''}${m[2]}`};
// ---------- piezas de los avisos, la tabla y la leyenda
const CAPAE={'límites municipales':'Municipal boundaries','límites comarcales':'Comarca boundaries','zonas ERACIS':'ERACIS areas',distritos:'Census districts'};
const capaEn=x=>{if(x==='Datos de la pirámide')return 'Data of the pyramid';const m=/^Capas? de (.+?)(?: de (#))?$/.exec(x);if(!m)return null;const t=CAPAE[m[1]]||(plur(m[1])?may1(plur(m[1])):null);return t&&`${t} layer${/^Capas/.test(x)?'s':''}${m[2]?' of #':''}`};
// un valor suelto: «12,3 %», «sin dato», «oculto por secreto estadístico»
const valE=x=>/^[−+≤≥ ]*#(?: ?[%€])?$/.test(x)?x:val(x)||T(x)||T(may1(x))&&min1(T(may1(x)));
const BASE_EN=x=>({'población oculta':'hidden population','población sin dato':'population with no data'})[x]||(k=>k&&({habitantes:'# inhabitants',habitante:'# inhabitant',electores:'# electors',inmuebles:'# properties'})[k[1]])(/^# (\S+)$/.exec(x))||null;
// «la zona básica de salud @», «@», «la provincia»: de qué es una lista
const conten=x=>{if(x==='provincia')return 'the province';if(x==='@')return '@';const m=/^(.+?)( de)? @$/.exec(x),s=m&&sing(m[1]==='distrito'?'distrito censal':m[1]);return s&&`the ${s}${m[2]?' of':''} @`};
const METE={cuantiles:'quantiles',quintiles:'quintiles','quintiles (por defecto)':'quintiles (default)','cortes naturales (Jenks)':'natural breaks (Jenks)','intervalos iguales':'equal intervals','media ± # desviación típica':'mean ± # standard deviation','cortes manuales':'manual breaks'};
// de dónde salen las clases del mapa: «quintiles de los 103 valores publicados en 2024 en este ámbito»
const nvE=x=>{const m=/^(?:los # valores publicados|(el único) valor publicado) (?:en (.+?)|de (.+?) a (.+?)) en este ámbito(; tramos fijos, iguales para todos los años de esta fuente)?$/.exec(x);if(!m)return null;const f=perE,a=m[2]?f(m[2]):f(m[3])&&f(m[4])?`${f(m[3])} to ${f(m[4])}`:null;return a&&`the ${m[1]?'only published value':'# published values'} ${m[2]?'in':'from'} ${a} at this level${m[5]?'; fixed classes, the same for all the years of this source':''}`};
function clasE(x){const p=/\.$/.test(x)?'.':'';let s=x.replace(/\.$/,''),M0=/^\p{Lu}/u.test(s);if(!/en este ámbito/.test(s))return null;s=s[0].toLowerCase()+s.slice(1);
 const L=[[/^quintiles de (l.+|el .+)$/,n=>`quintiles of ${n}`],[/^cuantiles de # clases de (l.+|el .+)$/,n=>`quantiles in # classes of ${n}`],[/^cuantiles de # clases ajustados a los empates de (l.+|el .+)$/,n=>`quantiles in # classes adjusted to the ties of ${n}`],
  [/^# clases de cortes naturales \(Jenks\) de (l.+|el .+)$/,n=>`# classes of natural breaks (Jenks) of ${n}`],[/^# intervalos iguales entre el mínimo y el máximo de (l.+|el .+)$/,n=>`# equal intervals between the minimum and the maximum of ${n}`],
  [/^media ± # desviación típica de (l.+?) \(cortes en (.+)\)$/,(n,c)=>`mean ± # standard deviation of ${n} (breaks at ${c})`],[/^quintiles ajustados a los empates de (l.+?): los cortes de los quintiles se repetían o dejaban vacía la clase más baja, así que cada corte va entre dos valores distintos y las clases quedan lo más parejas posible$/,n=>`quintiles adjusted to the ties of ${n}: the quintile breaks were repeated or left the lowest class empty, so each break goes between two different values and the classes are as even as possible`],
  [/^una clase por valor: (l.+?) solo toman # valores distintos$/,n=>`one class per value: ${n} only take # different values`],[/^una sola clase, con (el .+?): (.+)$/,(n,c)=>`a single class, with ${n}: ${c}`],[/^una sola clase: (l.+?) valen todos (.+)$/,(n,c)=>`a single class: ${n} are all ${c}`],
  [/^escala divergente simétrica sobre (l.+?): neutro (?:por debajo de (.+?) en valor absoluto|en #), tono débil (?:desde (.+?)|por encima de #) y tono fuerte desde (.+?) en valor absoluto, umbrales que son los valores de las posiciones n\/# y #n\/# de las magnitudes ordenadas$/,(n,a,b,c)=>`symmetric diverging scale over ${n}: neutral ${a?`below ${a} in absolute value`:'at #'}, light tone ${b?`from ${b}`:'above #'} and strong tone from ${c} in absolute value, thresholds that are the values at positions n/# and #n/# of the ordered magnitudes`]];
 const o=/^cortes manuales elegidos por quien consulta \((.+?)\) sobre (l.+?|el .+?); las clases pueden quedar vacías o desequilibradas$/.exec(s);if(o){const n=nvE(o[2]);return n&&(M0?may1:t=>t)(`manual breaks chosen by the reader (${o[1]}) over ${n}; classes may be empty or uneven`)+p}
 for(const [r,f] of L){const m=r.exec(s);if(m){const n=nvE(m[1]);if(n)return (M0?may1:t=>t)(f(n,...m.slice(2)))+p}}return null}
// «del cociente de localización…», «de la tasa de paro…»: el indicador, por el nombre que le da js/bloques.js
const suDe=x=>{const q=x.replace(/^del /,'el ').replace(/^de /,''),s=sujs().find(y=>y[0]===q);return s?s[1]:T(may1(x.replace(/^(?:del|de la|de los|de las) /,'')))&&min1(T(may1(x.replace(/^(?:del|de la|de los|de las) /,''))))};
const REG=[
 [/^Qué significa: (.+)$/,m=>{const t=T(m[1]);return t&&`What it means: ${t}`}],
 // la nota de los agregados propios de renta: una media ponderada por la población del grupo que mide el indicador
 [/^Agregado propio( \(comarca, provincia, arciprestazgo, areass, zonass, zonacap, pjud, dsalud, zbs, barrio\), #( a #)?)?: media de los municipios \(o de las secciones, en las unidades que parten un municipio\) ponderada por (la población|la renta bruta total de cada unidad)( española| extranjera| menor de # años| de # a # años| de # y más años)? del mismo año \((tabla #|población por el porcentaje del grupo, tabla #|# menos los dos porcentajes anteriores, tabla #|renta bruta media por persona, tabla #, por población, tabla #)\)(?:; (las mujeres|los hombres) de cada unidad según el reparto por sexo de ese grupo a # MES del año siguiente en el Padrón continuo \(hasta # y en #\) o en el Censo Anual \(tablas # y #\), porque el Atlas no publica la población por sexo)?\.$/,
  m=>`Own aggregate${m[1]?` (all levels except municipality, district and census tract), #${m[2]?' to #':''}`:''}: mean of the municipalities (or of the census tracts, in the units that split a municipality) weighted by the ${/renta/.test(m[3])?'total gross income of each unit':{' española':'Spanish population',' extranjera':'foreign population',' menor de # años':'population under #',' de # a # años':'population aged # to #',' de # y más años':'population aged # and over'}[m[4]]||'population'} in the same year (${{t:'table #',p:'population times the percentage of the group, table #','#':'# minus the two previous percentages, table #',r:'mean gross income per person, table #, times population, table #'}[m[5][0]]})${m[6]?`; the ${/muj/.test(m[6])?'women':'men'} of each unit according to the sex split of that group on # MES of the following year in the Padrón (up to # and in #) or in the Annual Census (tables # and #), because the Atlas does not publish population by sex`:''}.`],
 // ---------- avisos, tabla y leyenda
 [/^(?:Blocks in .+|Profile|Search|Method|Custom area)$/,m=>m[0]], // ya en inglés: los escribe js/idioma.js
 [/^(Atlas|Censo|Padrón) # · tabla #$/,m=>`${m[1].replace('Censo','Census')} # · table #`],
 [/^(Datos de la pirámide|Capas? de .+?)( \(todos los años\))?: # (kB|MB) recibidos(?: de # (kB|MB))?$/,m=>{const t=capaEn(m[1]);return t&&`${t}${m[2]?' (all years)':''}: # ${m[3]} received${m[4]?` out of # ${m[4]}`:''}`}],
 [/^@ · (.+) · (# \S+|población oculta|población sin dato)(, base pequeña)?$/,m=>{const v=valE(m[1]),p=BASE_EN(m[2]);return v&&p&&`@ · ${v} · ${p}${m[3]?', small base':''}`}],
 [/^(.+?): se muestra @, que contiene a @\.$/,m=>{const s=sing(m[1]);return s&&`${may1(s)}: @ is shown, which contains @.`}],
 [/^(.+?): se muestra @, (?:la|el) (más poblad[ao] de|que comparte más población con) @ \(Censo de #\); puedes elegir otra unidad en «Unidad»\.$/,m=>{const s=sing(m[1]);return s&&`${may1(s)}: @ is shown, the ${/^más/.test(m[2])?'most populated one in':'one that shares most population with'} @ (# Census); you can choose another unit in “Unit”.`}],
 [/^(Barrios de la capital|Zonas de la capital|Zonas desfavorecidas de la ERACIS|.+?) (?:de la|del|de) (provincia|@|[^.:;]+? @), (.+?) \((.+)\)\.$/,m=>{const a=plur(m[1]),c=conten(m[2]),p=perE(m[3]),f=fte(m[4]);return a&&c&&p&&f?`${may1(a)} of ${c}, ${p} (${f}).`:null}],
 [/^(Barrios de la capital|Zonas de la capital|Zonas desfavorecidas de la ERACIS|.+?) (?:de la|del|de) (provincia|@|[^.:;]+? @), (.+?) \((.+)\): # en (?:# categorías distintas|una categoría)( y # en empate)?\.$/,m=>{const a=plur(m[1]),c=conten(m[2]),p=perE(m[3]),f=fte(m[4]);return a&&c&&p&&f?`${may1(a)} of ${c}, ${p} (${f}): # in ${/una cat/.test(m[0])?'one category':'# different categories'}${m[5]?' and # tied':''}.`:null}],
 [/^Sin categoría \(#\)$/,()=>'No category (#)'],[/^Otras: (.+)$/,m=>{const t=m[1].split(', ').map(x=>T(x));return t.every(Boolean)?`Others: ${t.join(', ')}`:null}],
 [/^Con trama: # de ellas tienen? cota (?:del|de la) (INE|IECA|agregado) \(([≤≥])\) y están? con certeza en esta clase$/,m=>`Hatched: # of them ${/tienen/.test(m[0])?'have':'has'} an ${m[1]==='agregado'?'aggregate':m[1]} bound (${m[2]}) and ${/están/.test(m[0])?'are':'is'}, with certainty, in this class`],
 [/^(@|[Nn]o calculable|[Nn]o procede|[Ss]in valor): ((?:no calculable|no procede|sin valor|menos|contorno|la unidad|#).+)$/,m=>{if(m[1]==='@'){const t=T(m[2]);return t&&`@: ${t}`}const t=D.get(m[1].toLowerCase()+': '+m[2]);return t&&(/^\p{Lu}/u.test(m[1])?may1(t):t)}],
 [new RegExp(`^(${PERX}) a (${PERX})$`),m=>/^(?:MES )?#$/.test(m[1])?null:`${perE(m[1])} to ${perE(m[2])}`],[/^(?:Generales|Senado|Autonómicas|Municipales|Europeas) (?:MES )?#$/,m=>perE(m[0])],
 [new RegExp(`^Evolución, (${PERX}) a (${PERX})$`),m=>`Trend, ${perE(m[1])} to ${perE(m[2])}`],[new RegExp(`^Tramos fijos (${PERX})-(${PERX}), para comparar (años|periodos)$`),m=>`Fixed classes ${perE(m[1])}-${perE(m[2])}, to compare ${m[3]==='años'?'years':'periods'}`],
 [new RegExp(`^(.+) por ([^,]+?)( de @)?, (${PERX})$`),m=>{const t=T(m[1]),n=sing(m[2]);return t&&n&&`${t} by ${n}${m[3]?' of @':''}, ${perE(m[4])}`}],
 [new RegExp(`^(.+), ((?:Generales|Senado|Autonómicas|Municipales|Europeas) (?:MES )?#)$`),m=>{const t=T(m[1]);return t&&`${t}, ${perE(m[2])}`}],
 [new RegExp(`^((?:Provincia de|Municipio|Comarca|Barrio|Distrito censal|Sección censal) )?@, (${PERX}) \\((SIEL|Ministerio del Interior)\\): (.+)$`),m=>{const v=valE(m[4]),n=m[1]?T(m[1].trim()+' @')||({'Provincia de ':'Province of @'})[m[1]]:'@';return v&&n&&`${n}, ${perE(m[2])} (${m[3].replace('Ministerio del Interior','Ministry of the Interior')}): ${v}`}],
 [/^Recuentos oficiales de cada convocatoria \((.+)\) y sumas propias a partir de ellos\.$/,m=>{const t=T(m[1]);return t&&`Official counts of each election (${t.replace(/^Elections \((.+)\)$/,'$1')}) and own sums built from them.`}],
 [/^Base pequeña: (.+?) \(menos de #\)$/,m=>{const k=/^([≤≥] )?# (habitantes|electores|inmuebles)$/.exec(m[1]);return k&&`Small base: ${k[1]||''}# ${{habitantes:'inhabitants',electores:'electors',inmuebles:'properties'}[k[2]]} (fewer than #)`}],
 [/^(Municipio |Comarca |Provincia |Arciprestazgo )?@(?: \((Atlas|Censo|Padrón)\))?(: sin valores publicados:|;) ((?:oculta|acotada|no procede|sin dato|no calculable) (?:en|de) [^;]+(?:; (?:oculta|acotada|no procede|sin dato|no calculable) (?:en|de) [^;]+)+)$/,m=>{const e=m[4].split('; ').map(x=>{const k=/^(oculta|acotada|no procede|sin dato|no calculable) (en|de) ((?:# a #|MES #|#)(?:(?:, | y )(?:# a #|MES #|#))*)$/.exec(x);return k&&`${{oculta:'hidden',acotada:'bounded','no procede':'not applicable','sin dato':'no data','no calculable':'not calculable'}[k[1]]} ${k[2]==='en'?'in':'from'} ${k[3].replace(/ a /g,' to ').replace(' y ',' and ')}`});return e.every(Boolean)?`${m[1]?T(m[1].trim())+' ':''}@${m[2]?` (${m[2].replace('Censo','Census')})`:''}${m[3]===';'?';':': no published values:'} ${e.join('; ')}`:null}],
 [/^(# unidades tienen|# unidad tiene) menos de # (habitantes|electores|inmuebles), base pequeña \(\*\): su valor puede cambiar mucho (de un año a otro|de una convocatoria a otra)\.$/,m=>{const v=/es t/.test(m[1]);return `${v?'# units have':'# unit has'} fewer than # ${{habitantes:'inhabitants',electores:'electors',inmuebles:'properties'}[m[2]]}, a small base (*): ${v?'their values':'its value'} can change a lot ${/año/.test(m[3])?'from one year to the next':'from one election to the next'}.`}],
 // búsqueda por calle: «impares del 1 al 15; pares del 2 al 18»
 [/^(?:sin numeración|(?:impares|pares) del #\p{L}? (?:al #\p{L}?|en adelante))(?:; (?:sin numeración|(?:impares|pares) del #\p{L}? (?:al #\p{L}?|en adelante)))*$/u,m=>m[0].split('; ').map(x=>x==='sin numeración'?'no numbers':x.replace('impares del ','odd numbers ').replace('pares del ','even numbers ').replace(' al ',' to ').replace(' en adelante',' onwards')).join('; ')],
 [/^# (vía coincide|vías coinciden)(; se muestran las # primeras, afina el nombre o elige municipio)?(; # de ellas no tienen? tramo con el número #)?\.$/,m=>`# ${/ide$/.test(m[1])?'street matches':'streets match'}${m[2]?'; the first # are shown, refine the name or choose a municipality':''}${m[3]?`; # of them ${/tienen/.test(m[3])?'have':'has'} no range with number #`:''}.`],
 [/^Fuente: INE, Callejero del Censo Electoral, MES # \(referencia (.+)\), consulta del (.+)\.$/,m=>`Source: INE, Electoral Roll Street Directory, MES # (reference date ${m[1]}), consulted on ${m[2]}.`],
 [/^s\/n$/,()=>'s/n'],
 // buscador de unidades
 [/^# (resultados?|[^;]+?)( en todos los ámbitos| en [^;]+?)?(, con las recientes primero)?(; # más en otros ámbitos \(última fila\))?(\. Flechas para recorrer, Intro para elegir\.)?$/,m=>{const r=/^resultado/.test(m[1]),n=r?(m[1]==='resultado'?'result':'results'):plur(m[1]),l=m[2]?(m[2]===' en todos los ámbitos'?' at all levels':plur(m[2].slice(4))?` in ${plur(m[2].slice(4))}`:null):'';return n&&l!==null&&(r||m[3]||m[5])?`# ${n}${l}${m[3]?', recent ones first':''}${m[4]?'; # more at other levels (last row)':''}${m[5]?'. Arrow keys to move, Enter to choose.':''}`:null}],
 [/^(.+?) · (#)( · .+?)??( · unidad actual)?$/,m=>{const n=sing(m[1]);return n&&`${may1(n)} · #${m[3]||''}${m[4]?' · current unit':''}`}],
 [/^(.+) \(#\)$/,m=>{const p=PLUR[m[1][0].toLowerCase()+m[1].slice(1)]&&plur(m[1]);return p?`${may1(p)} (#)`:null}],
 // zona a medida
 [/^No se añade # código que no es (?:una?|un) (.+?) \((.+)\)\.$/,m=>{const n=sing(m[1]);return n&&`# code is not added because it is not a ${n} (${m[2]}).`}],[/^No se añaden # códigos que no son (.+?) \((.+)\)\.$/,m=>{const n=plur(m[1]);return n&&`# codes are not added because they are not ${n} (${m[2]}).`}],
 [/^Se vació la zona: una zona usa un solo tipo de unidad \(tenía (?:#|una?) (.+)\)\.$/,m=>{const n=plur(m[1])||sing(m[1]);return n&&`The area was emptied: an area uses a single type of unit (it had # ${n}).`}],
 [/^# unidad(?:es)? añadidas?; (# no cabe|# no caben): el máximo es # unidades\.$/,()=>'# units added; # do not fit: the maximum is # units.'],
 // la nota de una copia: «Renta neta media por persona (€); municipios de la provincia»
 [/^(.+) \((.+)\); (Barrios de la capital|Zonas de la capital|zonas desfavorecidas de la ERACIS|barrios de la capital|zonas de la capital|.+?) (?:de la|del|de) (provincia|@|[^.:;]+? @)(, con # (?:habitantes|electores|inmuebles) o más)?\.$/,m=>{const t=T(m[1]),u=T(m[2])||D.get(m[2]),p=plur(m[3]),c=conten(m[4]);return t&&u&&p&&c?`${t} (${u}); ${p} of ${c}${m[5]?`, with # ${/habit/.test(m[5])?'inhabitants':/elec/.test(m[5])?'electors':'properties'} or more`:''}.`:null}],
 [/^@ ocupa el puesto # de #\.$/,()=>'@ ranks # out of #.'],
 [/^@ es (?:el único|la única) (.+) con valor\.$/,m=>{const s=sing(m[1]);return s&&`@ is the only ${s} with a value.`}],
 [/^@ comparte los puestos #–# de # con (otra unidad|otras # unidades) (con el mismo valor publicado|acotadas? por el (?:INE|IECA)|con cota)(: su orden entre ellas no se conoce)?\.$/,m=>`@ shares ranks #–# of # with ${m[1]==='otra unidad'?'another unit':'# other units'} ${/mismo/.test(m[2])?'with the same published value':'with a bound'}${m[3]?': the order among them is not known':''}.`],
 [/^(Las # unidades|La unidad) (acotadas? por el INE|acotadas? por el IECA|con cota del INE|con cota del IECA|con cota del agregado) \(([≤≥])\) están?, con certeza, por (debajo del mínimo|encima del máximo) publicado \((.+?)\): (ocupa el último puesto|ocupa el primer puesto|empatan en los puestos #–#)\.$/,m=>{const u=/^Las/.test(m[1]),o=/IECA/.test(m[2])?'IECA':/INE/.test(m[2])?'INE':'aggregate',v=valE(m[5]);return v&&`The ${u?'# units':'unit'} with an ${o} bound (${m[3]}) ${u?'are':'is'}, with certainty, ${/^deb/.test(m[4])?'below the lowest':'above the highest'} published value (${v}): ${/último/.test(m[6])?'it takes the last place':/primer/.test(m[6])?'it takes the first place':'they tie at ranks #–#'}.`}],
 [/^(Las # unidades|La unidad) (acotadas? por el INE|acotadas? por el IECA|con cota del INE|con cota del IECA|con cota del agregado) \(([≤≥])\) están?, con certeza, en el (mínimo|máximo) publicado \((.+?)\) o por (?:debajo|encima), así que empatan? en los puestos #–# con (la unidad|las # unidades) cuyo valor publicado es ese (?:mínimo|máximo)\.$/,m=>{const u=/^Las/.test(m[1]),o=/IECA/.test(m[2])?'IECA':/INE/.test(m[2])?'INE':'aggregate',v=valE(m[5]),b=m[4]==='mínimo';return v&&`The ${u?'# units':'unit'} with an ${o} bound (${m[3]}) ${u?'are':'is'}, with certainty, at the ${b?'lowest':'highest'} published value (${v}) or ${b?'below':'above'} it, so ${u?'they tie':'it ties'} at ranks #–# with the ${m[6]==='la unidad'?'unit':'# units'} whose published value is that ${b?'minimum':'maximum'}.`}],
 [/^Fuera de la ordenación: (# unidad|# unidades), con su motivo debajo\.$/,m=>`Outside the ranking: ${/es$/.test(m[1])?'# units':'# unit'}, with the reason below.`],
 [/^Sin categoría: (# unidad|# unidades), con su motivo debajo\.$/,m=>`No category: ${/es$/.test(m[1])?'# units':'# unit'}, with the reason below.`],
 [/^(Habitantes|Electores|Inmuebles): (.+?)(?:; (# unidades tienen|# unidad tiene) menos de # (habitantes|electores|inmuebles), base pequeña \(\*\): su valor puede cambiar mucho (de un año a otro|de una convocatoria a otra))?\.?$/,m=>{const h={Habitantes:'Inhabitants',Electores:'Electors',Inmuebles:'Properties'}[m[1]],b=m[2];let t=null,k;
   if(k=/^población del (Censo|Atlas|Padrón) (de|a) (.+)$/.exec(b)){const p=/^(?:# MES #|MES #|#)$/.test(k[3])?k[3]:null;t=p&&`${k[1].replace('Censo','Census')} population ${k[2]==='a'?'on':'of'} ${p}`}
   else if(k=/^censo electoral de (.+)$/.exec(b)){const p=perE(k[1]);t=p&&`electoral roll of ${p}`}
   else if(/^viviendas en alquiler de la misma fuente, tipo y año(?: de #)?$/.test(b))t=`rented dwellings of the same source, type and year${/#/.test(b)?' (#)':''}`;
   if(!t)return null;const n={habitantes:'inhabitants',electores:'electors',inmuebles:'properties'}[m[4]];return `${h}: ${t}${m[3]?`; ${/es t/.test(m[3])?'# units have':'# unit has'} fewer than # ${n}, a small base (*): ${/es t/.test(m[3])?'their values':'its value'} can change a lot ${/año/.test(m[5])?'from one year to the next':'from one election to the next'}`:''}.`}],
 [/^Filtro de (población mínima|electores mínimos|inmuebles mínimos): # (habitantes|electores|inmuebles) o más; (no queda fuera ninguna unidad|quedan fuera # unidad(?:es)? por debajo)( y # sin población conocida)?\.$/,m=>`Filter by ${{'población mínima':'minimum population','electores mínimos':'minimum number of electors','inmuebles mínimos':'minimum number of properties'}[m[1]]}: # ${{habitantes:'inhabitants',electores:'electors',inmuebles:'properties'}[m[2]]} or more; ${/^no/.test(m[3])?'no unit is left out':`# ${/es por/.test(m[3])?'units are':'unit is'} left out below it`}${m[4]?' and # with no known population':''}.`],
 [/^@ queda fuera por el filtro\.$/,()=>'@ is left out by the filter.'],
 [/^Ordenada por (valor|unidad|código|estado|tramo del mapa), de (menor a mayor|mayor a menor)\.$/,m=>`Sorted by ${{valor:'value',unidad:'unit','código':'code',estado:'status','tramo del mapa':'map class'}[m[1]]}, ${m[2]==='menor a mayor'?'ascending':'descending'}.`],
 [/^(Valor|Unidad|Código|Estado|Tramo del mapa) ([▲▼])$/,m=>`${T(m[1])} ${m[2]}`],
 [/^# unidad(es)?, las mismas del mapa$/,m=>`# unit${m[1]?'s':''}, the same as on the map`],
 [/^(.+) por (.+?)( de @)?, (.+?) \((.+)\): (?:l[ao]s # (.+?) dibujad[ao]s|(?:la única|el único) (.+?) dibujad[ao]) en el mapa$/,m=>{const t=T(m[1]),s=sing(m[2]),p=perE(m[4]),u=T(m[5])||D.get(m[5]),n=m[6]?plur(m[6]):sing(m[7]);return t&&s&&p&&u&&n?`${t} by ${s}${m[3]?' of @':''}, ${p} (${u}): ${m[6]?`the # ${n}`:`the only ${n}`} drawn on the map`:null}],
 [/^(.+), con trama \(cota en el extremo\)$/,m=>{const t=T(m[1]);return t&&`${t}, hatched (bound at the end)`}],
 [/^(.+) \(clase vacía\)$/,m=>{const t=T(m[1]);return t&&`${t} (empty class)`}],
 [/^(.+) Total: #\.$/,m=>{const t=m[1].replace(/\.$/,'').split('; ').map(x=>{const k=/^(.+): #$/.exec(x),e=k&&(T(k[1])||T(may1(k[1])));return e?`${e}: #`:null});return t.every(Boolean)?`${t.join('; ')}. Total: #.`:null}],
 [/^Fuera de tramos, (.+)$/,m=>{const t=T(may1(m[1]));return t&&`Outside the classes, ${min1(t)}`}],
 [/^Cota (inferior|superior) (?:del|de la) (INE|IECA|agregado) \(([≤≥])\), (en la clase extrema|fuera de tramos)$/,m=>`${m[2]==='agregado'?'Aggregate':m[2]} ${m[1]==='inferior'?'lower':'upper'} bound (${m[3]}), ${/^en/.test(m[4])?'in the extreme class':'outside the classes'}`],
 [/^Tramos: (.+?)(, # clases)?$/,m=>{const t=METE[m[1]];return t&&`Classes: ${t}${m[2]?', # classes':''}`}],
 [/^Método: (.+?)(?:; cortes: (.+))?$/,m=>{const t=METE[m[1]];return t&&`Method: ${t}${m[2]?`; breaks: ${m[2]}`:''}`}],
 [/^Entre (.+) \(excluido\) y (.+), los valores publicados que se pintan\.$/,m=>{const a=valE(m[1]),b=valE(m[2]);return a&&b&&`Between ${a} (excluded) and ${b}, the published values that are drawn.`}],
 [/^No se aplican los cortes: (.+)\.$/,m=>{const t=T(m[1]);return t&&`The breaks are not applied: ${t}.`}],
 [/^cada corte debe estar por encima del mínimo publicado \((.+)\) y no por encima del máximo \((.+)\)$/,m=>`each break must be above the lowest published value (${m[1]}) and not above the highest (${m[2]})`],
 [/^(.+)$/,m=>clasE(m[1])],
 [/^Fuente: (.+)\.$/,m=>{const t=T(m[1]+'.')||T(m[1]);return t&&`Source: ${t.replace(/\.$/,'')}.`}],
 [/^Grupo pequeño: en una unidad de # habitantes, la mediana de las dibujadas, (una persona más o menos basta|dos personas más o menos bastan) para cambiar de color en alguna clase\.$/,m=>`Small group: in a unit of # inhabitants, the median of those drawn, ${/^una/.test(m[1])?'one person more or fewer is enough':'two people more or fewer are enough'} to change colour in some class.`],
 [/^ATLAS ALMERÍA: Estadísticas interactivas por sección censal, (.+)$/,m=>`ATLAS ALMERÍA: Interactive statistics by census tract, ${m[1]}`],[/^Vista: (https?:.+)$/,m=>`View: ${m[1]}`],
 [/^Datos del IECA bajo licencia CC BY #: cítese «(.+)» y la actividad\.$/,m=>`IECA data under a CC BY # licence: cite “${m[1]}” and the activity.`],[/^Fuentes: (.+)\.$/,m=>{const t=m[1].split('; ').map(x=>{const k=/^(.+?) (\(.+\)), (.+)$/.exec(x),n=k&&D.get(k[1]);return n?`${n} ${k[2]}, ${k[3].replace(/ a /g,' to ').replace(' y ',' and ')}`:null});return t.every(Boolean)?`Sources: ${t.join('; ')}.`:null}],
 [/^Descarga iniciada: (.+)$/,m=>`Download started: ${m[1]}`],
 [/^Vista: (.+)$/,m=>{const t=T(m[1]);return t&&`View: ${t}`}],
 [/^(Quitar|Añadir) @$/,m=>`${m[1]==='Quitar'?'Remove':'Add'} @`],
 [/^Cubre el # % (?:de la población( española| extranjera| del grupo| de referencia)?|(de los hogares)|(de la renta))\.$/,m=>`It covers # % of ${m[2]?'the households':m[3]?'the income':`the ${{' española':'Spanish ',' extranjera':'foreign ',' de referencia':'reference '}[m[1]]||''}population${m[1]===' del grupo'?' of the group':''}`}.`],
 [/^No llega al # % de cobertura\.$/,()=>'It does not reach # % coverage.'],
 [/^Fuera, por cota, oculto o sin dato: # \((.+)\)\.$/,m=>/^@(?:, @)*…?$/.test(m[1])?`Left out because of a bound, a hidden value or no data: # (${m[1]}).`:null],
 [/^Sin (población, hogares o renta conocidos|población conocida): #\.$/,m=>`${/hogares/.test(m[1])?'With no known population, households or income':'With no known population'}: #.`],
 [/^Es una cota: el INE solo acota (.+?)(?:; las demás, con dato, reúnen el # % (?:de la población|de los hogares|de la renta)( española| extranjera)?)?\.$/,m=>{const k=/^(sus # unidades|# de sus # unidades)(?: \((.+)\))?$/.exec(m[1]);return k&&`It is a bound: the INE only bounds ${/^sus/.test(k[1])?'its # units':'# of its # units'}${k[2]?` (${k[2]})`:''}${/demás/.test(m[0])?`; the others, with a value, account for # % of ${/hogares/.test(m[0])?'the households':/renta/.test(m[0])?'the income':`the ${{' española':'Spanish ',' extranjera':'foreign '}[m[2]]||''}population`}`:''}.`}],
 [/^Cota: el (INE|IECA) solo acota (?:sus # (.+?)|# de sus # (.+?); (?:las|los) demás, con dato, reúnen el # % de la población( del grupo| de referencia)?)$/,m=>{const n=plur(m[2]||m[3]);return n&&`Bound: the ${m[1]} only bounds ${m[2]?`its # ${n}`:`# of its # ${n}; the others, with a value, account for # % of the ${m[4]===' de referencia'?'reference ':''}population${m[4]===' del grupo'?' of the group':''}`}`}],
 [/^Solo con cota: (@(?:, @)*)$/,m=>`Only with a bound: ${m[1]}`],[/^Sin (@(?:, @)*)$/,m=>`Without ${m[1]}`],
 [/^Solo se agrega en (.+)\.$/,m=>/^#(?: a #)?(?:(?:, | y )#(?: a #)?)*$/.test(m[1])?`It is only aggregated in ${m[1].replace(/ a /g,' to ').replace(' y ',' and ')}.`:null],
 [/^# de # ([^·]+?) · # habitantes según el Censo a # MES #(?: \(# sin dato ese año, fuera de la suma\))?\.$/,m=>{const p=plur(m[1]);return p&&`# of # ${p} · # inhabitants according to the Census on # MES #${/sin dato/.test(m[0])?' (# with no data that year, left out of the sum)':''}.`}],
 [/^(#|ninguna?) de # (.+?) en el ámbito \(sin condiciones aplicadas\)\.$/,m=>{const p=plur(m[2]);return p&&`${m[1]==='#'?'#':'None'} of # ${p} at this level (no conditions applied).`}],
 [/^(#|[Nn]ingun[oa]) de # (.+?) cumplen? (las condiciones|la condición)(?:, (todas a la vez|basta una))?(.*)$/,m=>{const p=plur(m[2]);return p&&!m[5].replace(/\.$/,'')?`${m[1]==='#'?'#':'None'} of # ${p} meet${/cumple /.test(m[0])?'s':''} the condition${/las/.test(m[3])?'s':''}${m[4]?(m[4]==='basta una'?', one is enough':', all at once'):''}${m[5]}`:null}],
 [/^(.+?): sin dato ((?:del|de la|de los|de las) .+)\.$/,m=>{const s=suDe(m[2]),n=m[1]==='@'?'@':(k=>{const a=/^(.+) @$/.exec(k);return a&&sing(a[1])?`${may1(sing(a[1]))} @`:null})(m[1]);return s&&n&&`${n}: no data for ${s}.`}],
 [/^El mapa y el ranking muestran (?:(?:los|las|sus) # (.+?)|(?:su|la|el) únic[ao] (.+?))( de la provincia)?\.$/,m=>{const p=m[1]?plur(m[1]):sing(m[2]);return p&&`The map and the ranking show ${m[1]?`${/ sus /.test(m[0])?'its':'the'} # ${p}`:`the only ${p}`}${m[3]?' of the province':''}.`}],
 [/^(.+) no tiene dato de (.+) en este ámbito: se muestra (.+)\.$/,m=>{const t=T(m[1]),a=perE(m[2]),b=perE(m[3]);return t&&a&&b&&`${t} has no data for ${a} at this level: ${b} is shown.`}],
 [/^(.+) no pertenece al bloque (.+): se muestra (.+)\.$/,m=>{const a=T(m[1]),b=T(m[2]),c=T(m[3]);return a&&b&&c&&`${a} does not belong to the ${b} block: ${c} is shown.`}],
 [/^El enlace pide (.+?), que no existen? en esta versión del atlas( \(los códigos de las secciones cambian con el seccionado de cada año\))?\.$/,m=>{const p=m[1].split(' y ').map(x=>{const k=/^(el bloque|el indicador|la unidad) «(.*)»$/.exec(x);return k&&`the ${{'el bloque':'block','el indicador':'indicator','la unidad':'unit'}[k[1]]} “${k[2]}”`});return p.every(Boolean)?`The link asks for ${p.join(' and ')}, which ${p.length>1?'do':'does'} not exist in this version of the atlas${m[2]?' (the codes of the census tracts change with the map of each year)':''}.`:null}],
 [/^El enlace «(.*)» no corresponde a ninguna vista del atlas\.$/,m=>`The link “${m[1]}” does not match any view of the atlas.`],
 [/^Ninguna unidad contiene «(.*)»\.$/,m=>`No unit contains “${m[1]}”.`],
 [/^Buscar «(.*)» en todos los ámbitos$/,m=>`Search for “${m[1]}” at all levels`],
 [/^# más en otros ámbitos(.*)$/,m=>m[1]?null:'# more at other levels'],
 [/^Ninguna vía del callejero coincide con «(.*)»( en @)?\.$/,m=>`No street in the directory matches “${m[1]}”${m[2]?' in @':''}.`],
 [/^Tabla desplazable: (.+)$/,m=>{const t=T(m[1])||(dado.has(m[1])?m[1]:null);return t&&`Scrollable table: ${t}`}],
 [/^#: contorno distinto en el seccionado de # \((difiere en # m²|comparte el # % de la superficie con el anterior)\)\.?$/,m=>`#: different outline in the census tract map of # (${/^dif/.test(m[1])?'it differs by # m²':'it shares # % of its area with the previous one'})${/\.$/.test(m[0])?'.':''}`],
 [/^@: (menos del # %|el # %|# %) de (.+)$/,m=>{const t=D.get(m[2]);return t&&`@: ${/^menos/.test(m[1])?'less than # %':'# %'} of ${t}`}],
 [/^(@|Agregado sin valor|Sin valor): (?:sin valor: )?el (INE|IECA|Ministerio) no publica valor de ese año$/,m=>`${m[1]==='@'?'@: no value':m[1]==='Agregado sin valor'?'Aggregate with no value':'No value'}: the ${m[2].replace('Ministerio','Ministry')} does not publish a value for that year`],
 [/^@ es el # % de (@|la provincia)(?:; peso en la provincia: # % y # %)?$/,m=>`@ is # % of ${m[1]==='@'?'@':'the province'}${/peso/.test(m[0])?'; share of the province: # % and # %':''}`],
 [/^Peso en la provincia: # % y # %$/,()=>'Share of the province: # % and # %'],
 [/^No se compara: (.+)$/,m=>{const E={'cota inferior':'a lower bound','cota superior':'an upper bound','valor oculto por secreto estadístico':'a value hidden by statistical confidentiality','valor no calculable':'a value that cannot be calculated','valor que no procede':'a value that is not applicable','sin dato':'no data'},p=m[1].split(' y ').map(x=>{const k=/^@ tiene (.+)$/.exec(x);return k&&E[k[1]]?`@ has ${E[k[1]]}`:null});return p.every(Boolean)?`Not compared: ${p.join(' and ')}`:null}],
 [/^(.+) \(sin dato\)$/,m=>{const t=ori(m[1]);return t&&`${t} (no data)`}],
 [/^(.+) \(no en este ámbito\)$/,m=>{const t=T(m[1]);return t&&`${t} (not at this level)`}],
 [/^Población con nacionalidad de ([^(]+)$/,m=>PAIS[m[1]]&&`Nationals of ${PAIS[m[1]]}`],
 [/^Índice de disimilitud, nacionalidad de (.+) frente a española$/,m=>PAIS[m[1]]&&`Dissimilarity index, nationals of ${PAIS[m[1]]} and of Spain`],
 [/^Índice de aislamiento, nacionalidad de (.+)$/,m=>PAIS[m[1]]&&`Isolation index, nationals of ${PAIS[m[1]]}`],
 [/^Cociente de localización, nacionalidad de (.+)$/,m=>PAIS[m[1]]&&`Location quotient, nationals of ${PAIS[m[1]]}`],
 [/^[A-ZÁ-Ú][\p{L} ]+$/u,m=>PAIS[m[0]]&&may1(PAIS[m[0]].replace(/^the /,''))],
 [/^(.+) \((Padrón|IECA|agregado propio)\)$/,m=>{const t=m[1][0]!=='@'&&T(m[1]);return t&&`${t} (${fte(m[2])})`}],
 [/^Población( española| extranjera)? con ingresos por unidad de consumo (bajo|sobre)(?: el)? (# €|# % de la mediana)(?:: (.+))?$/,m=>{const g={'menores de # años':'under #','de # a # años':'aged # to #','# y más años':'aged # and over','nacionalidad española':'Spanish nationality','nacionalidad extranjera':'foreign nationality',hombres:'men',mujeres:'women'},c=m[4]?m[4].split(', ').map(x=>g[x]):[];
  return c.every(Boolean)?`${m[1]?(m[1]===' española'?'Spanish':'Foreign')+' population':'Population'} with an income per consumption unit ${m[2]==='bajo'?'below':'above'} ${m[3].replace('de la mediana','of the median')}${c.length?': '+c.join(', '):''}`:null}],
 [/^Establecimientos: (.+)$/,m=>{const t=T(may1(m[1]));return t&&`Establishments: ${t[0].toLowerCase()+t.slice(1)}`}],
 [/^(Población ocupada de # y más años|Tasa de paro del Censo): (.+)$/,m=>{const g={hombres:'men',mujeres:'women','nacidos en España':'Spanish-born','nacidos en el extranjero':'foreign-born'}[m[2]];return g&&`${D.get(m[1])}: ${g}`}],
 [/^Voto a (.+)$/,m=>`Vote for ${m[1]}`],
 [/^(.+?) (MES #|#) \(([^()]+)\)( [▲▼])?$/,m=>{const a=T(m[1]),b=T(m[3])||(/^[%€]$/.test(m[3])?m[3]:null);return a&&b&&m[1][0]!=='@'?`${a} ${m[2]} (${b})${m[4]||''}`:null}],
 [/^(.+) por ([^,]+), (#|MES #|Generales #|Generales MES #)$/,m=>{const a=T(m[1]),b=sing(m[2]);return a&&b&&`${a} by ${b}, ${D.get(m[3])||m[3]}`}],
 [/^(.+) \((.+)\), por (?:año|periodo)\. Celda vacía: la fuente no tiene ese (?:año|periodo)\.$/,m=>{const a=T(m[1]),b=T(m[2])||(/^[%€]$/.test(m[2])?m[2]:null);return a&&b&&`${a} (${b}), by year. Empty cell: the source has no data for that year.`}],
 [/^Tabla desplazable: (.+)$/,m=>{const t=T(m[1]);return t&&`Scrollable table: ${t}`}],
 [/^Evolución (del|de la) (.+); los valores de cada línea están en la tabla de datos que sigue al gráfico$/,m=>{const u=(m[1]==='del'?'el ':'la ')+m[2],t=sujs().find(x=>x[0]===u)?.[1];return t&&`Series of ${t}; the values of each line are in the data table that follows the chart`}],
 // un punto de una serie: «@, 2024 (Atlas): 12.345 €», con su cota si la lleva
 [/^@(,)? ?(MES #|#|Generales #|Generales MES #)? ?\(([^()]+)\)(?:: (.+))?$/,m=>{const f=fte(m[3]),v=m[4]?val(m[4]):'';return f&&(!m[4]||v)?`@${m[1]||''}${m[2]?' '+(D.get(m[2])||m[2]):''} (${f})${v?': '+v:''}`:null}],
 [/^@,? #: ([≤≥] .+) \(cota (del INE|del IECA|del agregado)\)$/,m=>{const v=val(m[1]);return v&&`@, #: ${v} (${m[2]==='del agregado'?'aggregate':m[2].slice(4)} bound)`}],
 [/^@… \((.+)\)$/,m=>{const f=fte(m[1]);return f&&`@… (${f})`}],
 [/^(.+) de la provincia, (#|MES #) \((.+)\)$/,m=>{const p=plur(m[1]),f=fte(m[3]);return p&&f&&`${may1(p)} of the province, ${m[2]} (${f})`}],
 [/^(.+), tabla (#)(?:, seccionado de #)?(?:, agregado propio)?$/,m=>{const f=fte(m[1]);return f&&f+', table #'+(/seccionado/.test(m[0])?', # census tract map':'')+(/agregado propio$/.test(m[0])?', own aggregate':'')}],
 [/^La unidad acotada por el INE \(([≤≥])\) está, con certeza, por (debajo del mínimo|encima del máximo) publicado \((#(?: [%€])?)\): ocupa el (último|primer) puesto\.?$/,m=>`The unit bounded by the INE (${m[1]}) is, with certainty, ${m[2][0]==='d'?'below the lowest':'above the highest'} published value (${m[3]}): it takes the ${m[4][0]==='ú'?'last':'first'} place`],
 [/^Las # unidades acotadas por el INE \(([≤≥])\) están, con certeza, por (debajo del mínimo|encima del máximo) publicado \((#(?: [%€])?)\): empatan en los puestos #–#\.?$/,m=>`The # units bounded by the INE (${m[1]}) are, with certainty, ${m[2][0]==='d'?'below the lowest':'above the highest'} published value (${m[3]}): they tie at ranks #–#`],
 [/^(.+) \(# fuera por cota, oculto o sin dato\)$/,m=>{const t=T(m[1]);return t&&`${t} (# left out: bound, hidden or no data)`}],
 [/^@ · ([A-Z]+#)$/,m=>m[0]],
 [/^Repartida en el plano entre barrios: ((?:# % @(?:, )?)+) de su superficie dentro del plano; cuenta entera en el principal\.$/,m=>`Shared on the plan between neighbourhoods: ${m[1]} of its area within the plan; it counts whole in the main one.`],
 // etiquetas recortadas de los gráficos: «Municipio Roquetas de…»
 [/^(Provincia de|Provincia|Municipio|Comarca|Arciprestazgo|Distrito censal|Sección censal) ([^:;]+…)( \((?:Atlas|Censo|Padrón)\))?$/,m=>{const n={Provincia:'Province','Provincia de':'Province of',Municipio:'Municipality',Comarca:'Comarca',Arciprestazgo:'Deanery','Distrito censal':'Census district','Sección censal':'Census tract'}[m[1]];return `${n} ${m[2]}${m[3]?` (${{Atlas:'Atlas',Censo:'Census',Padrón:'Padrón'}[m[3].slice(2,-1)]})`:''}`}],
 [/^([^:;]+…)( \((?:Atlas|Censo|Padrón)\))?$/,m=>/^(?:@|[\p{Lu}][\p{L}.-]*(?: [\p{L}.-]+)*)/u.test(m[1])?m[1]+(m[2]||'').replace('Censo','Census'):null],
 [/^(Municipio |Comarca |Provincia |Arciprestazgo )?@(?: \((Atlas|Censo|Padrón)\))?(: sin valores publicados)?[;:] (oculta|acotada|no procede|sin dato|no calculable) (en|de) ((?:# a #|MES #|#)(?:(?:, | y )(?:# a #|MES #|#))*)$/,m=>`${m[1]?T(m[1].trim())+' ':''}@${m[2]?` (${m[2].replace('Censo','Census')})`:''}${m[3]?': no published values:':';'} ${{oculta:'hidden',acotada:'bounded','no procede':'not applicable','sin dato':'no data','no calculable':'not calculable'}[m[4]]} ${m[5]==='en'?'in':'from'} ${m[6].replace(/ a /g,' to ').replace(' y ',' and ')}`],
 // una lista de indicadores
 [/^(?:[^,.;:()]+, )+[^,.;:()]+\.$/,m=>{const t=m[0].slice(0,-1).split(', ').map(x=>x.split(' ').length>1||D.has(x)?T(x):null);return t.every(Boolean)?t.map((x,i)=>i?min1(x):x).join(', ')+'.':null}],
 [/^En (#|MES #), (?:el|la|los|las) (.+) no tiene valor para (?:la comarca|el municipio|la provincia de|el barrio|la zona) @\.$/,m=>{const t=T(may1(m[2]));return t&&`In ${m[1]}, the ${min1(t)} has no value for @.`}],
 [/^(Comarca|Municipio|Provincia|Arciprestazgo)( @)?: sin dato (?:del|de la|de los|de las|de) (.+)\.$/,m=>{const t=T(may1(m[3]));return t&&`${{Comarca:'Comarca',Municipio:'Municipality',Provincia:'Province',Arciprestazgo:'Deanery'}[m[1]]}${m[2]||''}: no data for ${t}.`}],
 [/^Sin dato en el ámbito (.+): no se agrega$/,m=>{const t=NIVE[m[1]];return t&&`No data at ${t[0]} level: not aggregated`}],
 [/^(.+) por (.+) de @, (#|MES #)$/,m=>{const t=T(m[1]),n=NIVE[m[2]];return t&&n&&`${t} by ${n[0]} of @, ${m[3]}`}],
 [/^(Barrios de la capital|Zonas desfavorecidas de la ERACIS|Municipios|Distritos censales|Secciones censales|Comarcas) de (la provincia|la comarca @|@), (.+) \((.+)\)\.$/,m=>{const a={'Barrios de la capital':'Neighbourhoods of the city','Zonas desfavorecidas de la ERACIS':'ERACIS disadvantaged areas',Municipios:'Municipalities','Distritos censales':'Census districts','Secciones censales':'Census tracts',Comarcas:'Comarcas'}[m[1]],p=/^(?:MES #|#|Generales #)$/.test(m[3])?m[3].replace('Generales','General'):T(m[3]),f=m[4].split(', ').map(x=>T(x)||T(may1(x)));return p&&f.every(Boolean)?`${a} of ${m[2].replace('la provincia','the province').replace('la comarca','the comarca')}, ${p} (${f.join(', ')}).`:null}],
 [/^(Comarca|Municipio|Distrito censal|Sección censal|Barrio de la capital): @ frente a (?:(Municipio|Distrito censal|Sección censal|Comarca|Barrio de la capital|Zona básica de servicios sociales): )?@\.?$/,m=>{const a=T(m[1]),b=m[2]?T(m[2]):'';return a&&b!==null&&`${a}: @ against ${b?b+': ':''}@${/\.$/.test(m[0])?'.':''}`}],
 [/^@ frente a (Municipio|Distrito censal|Sección censal|Comarca|Barrio de la capital): @\.$/,m=>{const b=T(m[1]);return b&&`@ against ${b}: @.`}],
 // «Comarca @: …», «Provincia; …»: como si empezara por el nombre
 [/^(Provincia|Municipio|Comarca|Arciprestazgo|Distrito censal|Sección censal|Barrio de la capital|Zona [^:;@]+|Partido judicial|Distrito de atención primaria|Área de servicios sociales)( @)?([:;] .+)$/,m=>{const a=T(m[1]),b=T('@'+m[3]);return a&&b&&b[0]==='@'?a+(m[2]||'')+b.slice(1):null}],
 [/^(.+) @ frente a (.+) @$/,m=>{const a=T(m[1].replace(/:$/,'')),b=T(m[2].replace(/:$/,''));return a&&b&&`${a}: @ against ${b}: @`}],
 [/^(.+): puestos? (#(?:–#)?) de #$/,m=>{const t=T(m[1]);return t&&`${t}: rank${m[2].length>1?'s':''} ${m[2]} of #`}],
 [/^(.+), (#): ([≤≥] # [%€]); de sus # secciones, # con valor publicado, # solo con cota del INE \((.+)\)$/,m=>{const t=T(m[1]);return t&&`${t}, #: ${m[3]}; of its # census tracts, # with a published value, # with only an INE bound (${m[4]})`}],
 [/^(Posición|Valores) (entre las # zonas ERACIS de la provincia|entre los # barrios de la capital) \(# es el valor más alto; no es un juicio: en unos indicadores más es mejor y en otros, peor\), comparación con @ y la provincia y cambio desde el primer año con dato (?:de la zona|del barrio) en la misma fuente\.$/,m=>`Position among the # ${/ERACIS/.test(m[2])?'ERACIS areas of the province':'neighbourhoods of the city'} (# is the highest value; it is not a judgement: in some indicators more is better and in others, worse), comparison with @ and the province and change since the first year with data for the ${/ERACIS/.test(m[2])?'area':'neighbourhood'} in the same source.`],
 [/^Valores que publica la fuente para la sección, su distrito \(@\), su municipio \(@, # secci(?:ón|ones)\) y la provincia, en el último año con valor de cada indicador\.$/,m=>`Values that the source publishes for the census tract, its district (@), its municipality (@, # census tract${/ones\)/.test(m[0])?'s':''}) and the province, in the last year with a value for each indicator.`],
 [/^Cambio de régimen \((.+?)\): en este ámbito y año (#|una) cotas? inferior(?:es)? \((≤ #(?: [%€])?)( la primera)?\) (?:son mayores|es mayor) que el mínimo publicado \((#(?: [%€])?)\), así que (ninguna de las # unidades|la unidad) con cota (?:del|de la) (INE|IECA|agregado) (?:no )?se ordena ni va en la clase extrema del mapa; quedan? fuera, con su signo ≤ o ≥\.$/,m=>{const t=T(m[1]);return t&&`Change of protection rule (${t}): at this level and year ${m[2]==='una'?'a lower bound':'# lower bounds'} (${m[3]}${m[4]?', the first one':''}) ${m[2]==='una'?'is':'are'} higher than the lowest published value (${m[5]}), so ${m[6]==='la unidad'?'the unit':'none of the # units'} with ${m[7]==='agregado'?'an aggregate':`an ${m[7]}`} bound is ${m[6]==='la unidad'?'not ranked and does not go':'ranked or goes'} in the extreme class of the map; ${m[6]==='la unidad'?'it is':'they are'} left out, with the sign ≤ or ≥.`}],
 [/^Informe de la sección: @ \((.+)\)$/,m=>{const p=m[1].split('; ').map(x=>x==='barrio @'?'neighbourhood @':x==='zona ERACIS @'?'ERACIS area @':null);return p.every(Boolean)?`Report on the census tract: @ (${p.join('; ')})`:null}],
 [/^(@); no calculable en ((?:MES #|#)(?:, (?:MES #|#))*(?: y (?:MES #|#))?)$/,m=>`@; not calculable in ${m[2].replace(' y ',' and ')}`],
 [/^(.+) \((Atlas|Censo|Padrón)\); no calculable en (.+)$/,m=>{const a=T(`${m[1]} (${m[2]})`);return a&&`${a}; not calculable in ${m[3].replace(' y ',' and ')}`}],
 [/^@; acotada en ((?:# a #|#)(?:(?:, | y )(?:# a #|#))*)$/,m=>`@; bounded in ${m[1].replace(/ a /g,' to ').replace(' y ',' and ')}`],
 [/^(.+) · ([A-Z]*#)$/,m=>{const t=D.get(m[1]);return t&&`${t} · ${m[2]}`}],
 [/^(.+) @$/,m=>{const t=NIVE[m[1][0].toLowerCase()+m[1].slice(1)]&&D.get(m[1]);return t&&`${t} @`}],
 [/^(.+) \(([^()]+)\)$/,m=>{const t=m[1][0]!=='@'&&T(m[1]),f=fte(m[2]);return t&&f&&`${t} (${f})`}],
 [/^Cota: el (INE|IECA) solo acota (# de sus #|sus #) (.+); (?:las|los) demás, con dato, reúnen el # % de la población(?: del grupo| de referencia)?$/,m=>{const p=plur(m[3]);return p&&`Bound: the ${m[1]} only bounds ${m[2].replace('de sus','of its').replace('sus','its')} ${p}; the rest, with data, hold # % of the population`}],
 [/^Cota: el (INE|IECA) solo acota sus # (.+)$/,m=>{const p=plur(m[2]);return p&&`Bound: the ${m[1]} only bounds its # ${p}`}],
 [/^Es la cota del (INE|IECA) para su única sección$/,m=>`It is the ${m[1]} bound for its only census tract`],
 [/^(@: |no: )?sin valor: el agregado cubriría solo el # % de la población(?: del grupo| de referencia)?(?: \((.+)\))?, por debajo del # % exigido$/,m=>{const g=m[2]?{'queda fuera @':'@ is left out','quedan fuera @, @':'@, @ are left out','quedan fuera @, @, @':'@, @, @ are left out','quedan fuera @ y @':'@ and @ are left out','quedan fuera @, @ y @':'@, @ and @ are left out','quedan fuera # unidades con cota u oculto':'# units with a bound or a hidden value are left out','quedan fuera # unidades':'# units are left out'}[m[2]]:'';return g===undefined?null:`${m[1]||''}no value: the aggregate would only cover # % of the population${g?` (${g})`:''}, below the # % required`}],
 [/^Cubre el # % de la población( del grupo| de referencia)? \(sin (.+)\)$/,m=>{const g=/^@(, @)*( y @)?$/.test(m[2])?m[2].replace(' y ',' and '):/^# (.+)$/.test(m[2])&&plur(m[2].slice(2))?'# '+plur(m[2].slice(2)):null;return g&&`Covers # % of the ${m[1]===' de referencia'?'reference population':'population'+(m[1]?' of the group':'')} (without ${g})`}],
 [/^Las # unidades con cota \(([≤≥])\) están, con certeza, por (debajo del mínimo|encima del máximo) publicado \((#(?: [%€])?)\): empatan en los puestos #–#\.?$/,m=>`The # bounded units (${m[1]}) are, with certainty, ${m[2][0]==='d'?'below the lowest':'above the highest'} published value (${m[3]}): they tie at ranks #–#`],
 [/^La unidad con cota \(([≤≥])\) está, con certeza, por (debajo del mínimo|encima del máximo) publicado \((#(?: [%€])?)\): ocupa el (último|primer) puesto\.?$/,m=>`The bounded unit (${m[1]}) is, with certainty, ${m[2][0]==='d'?'below the lowest':'above the highest'} published value (${m[3]}): it takes the ${m[4][0]==='ú'?'last':'first'} place`],
 [/^(.+) Detalle en «Cómo se calcula»\.$/,m=>{const t=T(m[1]);return t&&`${t} Details under “How it is calculated”.`}],
 [/^(.+), (#|MES #)$/,m=>{const t=m[1][0]!=='@'&&T(m[1]);return t&&`${t}, ${m[2]}`}],
 [/^(.+)([:;.])$/,m=>{const t=T(m[1]);return t&&t+m[2]}],
 [/^([^:]+): ([^:]+)$/,m=>{const a=T(m[1]),b=T(m[2]);return a&&b&&m[1][0]!=='@'?`${a}: ${b}`:null}]
];
// ---------- de un texto a su clave
const esc1=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),lar=(a,b)=>b.length-a.length;
const NOM=new Set(),ENT=new Set();for(const u of Object.values(UJ.unidades)){for(const n of [u.n,prosa(u.n)])NOM.add(n.replace(/ \d\d-\d{3}$|, distrito \d+$/,''));if(u.e){ENT.add(u.e);ENT.add(prosa(u.e))}}
const RXN=new RegExp(`(?<![\\p{L}\\d])(?:${[...NOM].sort(lar).map(esc1).join('|')})(?: \\d\\d-\\d{3}|, distrito \\d+)?(?: \\((?:${[...ENT].sort(lar).map(esc1).join('|')})\\))?(?![\\p{L}])`,'gu');
const RXM=new RegExp(`(?<![\\p{L}])(?:${Object.keys(MESE).map(esc1).join('|')})(?![\\p{L}])`,'gu'),RXC=/\d+(?:[.,]\d+)*/g;
function norma(s){const t={n:[],m:[],c:[]};
 t.q=s.replace(/[\s\u00a0\u202f]+/g,' ').trim().replace(RXN,x=>(t.n.push(x),'@')).replace(RXM,x=>(t.m.push(MESE[x]),'MES')).replace(RXC,(x,i,y)=>(t.c.push(/^\d+,\d\d?$/.test(x)?x.replace(',','.'):/^[1-9]\d{0,2}(\.\d{3})+$/.test(x)&&(x!=='1.000'||/^ (€|habitantes|personas|viviendas|unidades)/.test(y.slice(i+x.length)))?x.replace(/\./g,','):x),'#')).replace(/# de MES de #/g,'# MES #').replace(/# de MES/g,'# MES').replace(/MES de #/g,'MES #');return t}
const lug=n=>n.replace(/^Provincia de /,'Province of ').replace(/, distrito (\d+)/,', district $1');
// cada hueco toma la cifra, el lugar o el mes que le toca, en el mismo orden; «#~» gasta una cifra que en inglés no se escribe
const llena=(v,t)=>{let i=0,j=0,k=0;return v.replace(/#~|[#@]|MES/g,x=>x==='#~'?(i++,''):x==='#'?t.c[i++]:x==='@'?lug(t.n[j++]):t.m[k++])};
const cuenta=x=>[/#/g,/@/g,/MES/g].map(r=>(x.match(r)||[]).length).join();
const memo=new Map(),parte=q=>q.split(/(?<=[.;]) (?=[\p{Lu}«@#(])|(?<=:) (?=\p{Lu})/u);
function T(q){if(memo.has(q))return memo.get(q);memo.set(q,null);let r=D.get(q)??null;
 if(r===null&&!/\p{Ll}/u.test(q))r=q; // cifras, siglas y nombres de lugar
 if(r===null)for(const [x,f] of REG){const m=x.exec(q);if(m){r=f(m)||null;if(r)break}}
 if(r===null&&/^En (?:(?:MES )?#|las elecciones [^,]*), /.test(q))r=frase(q);
 if(r===null){const p=parte(q);if(p.length>1){const t=p.map(T);if(t.every(x=>x!==null))r=t.join(' ')}}
 memo.set(q,r);return r}
// en inglés el euro va delante de la cifra, y el porcentaje, pegado a ella
const signo=s=>s.replace(/(\d[\d,.]*)[ \u00a0]€/g,'€$1').replace(/(\d)[ \u00a0]%/g,'$1%');
const hecho=new Map(),falta=new Map(),dado=new Set();
// un texto en inglés, o null si no tiene traducción
function texto(s){if(hecho.has(s))return hecho.get(s);const t=norma(s);let r,g=true;
 if(/^En (?:(?:MES )?#|las elecciones [^,]*), /.test(t.q)){r=frase(t.q);g=r!==null}else r=T(t.q);if(r===null&&/^En /.test(t.q))r=T(t.q);
 if(r!==null&&cuenta(r)!==cuenta(t.q))r=null; // una frase que pierde o añade una cifra se queda en español: nunca una cifra por otra
 if(r!==null)r=signo(s.match(/^\s*/)[0]+llena(r,t)+s.match(/\s*$/)[0]),dado.add(r.trim());else falta.set(t.q,(falta.get(t.q)||0)+1);if(g)hecho.set(s,r);return r}
// ---------- la página
const AT=['aria-label','title','placeholder','alt','data-l'],LET=/\p{Ll}/u,SIG=/\d[ \u00a0][€%]/,FUERA='script,style,noscript,.tes,#portada,#idio,#pie,#fuentes,#calc>div,#view section[id^=m-],[lang=en]:not([data-ing]),[translate=no]';
const antes=new WeakMap(),antesA=new WeakMap(),ESP=new Set(D.keys());let ojo=null;
// los textos sueltos de un elemento se traducen todos o ninguno, para que no quede a medias; «lang» dice en qué idioma ha quedado
function elem(e){if(e.nodeType!==1||e.closest(FUERA))return;const N=[];let pend=false,hay=false;
 for(const n of e.childNodes)if(n.nodeType===3&&(LET.test(n.data)||SIG.test(n.data))){const a=antes.get(n);if(a&&a.en===n.data||dado.has(n.data.trim())&&!ESP.has(n.data.trim())){hay=true;continue}const t=texto(n.data);if(t===null)pend=true;else{hay=true;if(t!==n.data)N.push([n,t])}}
 if(!pend)for(const [n,t] of N){antes.set(n,{es:n.data,en:t});n.data=t}
 for(const k of AT){const v=e.getAttribute(k);if(!v||!LET.test(v)&&!SIG.test(v))continue;const m=antesA.get(e)||{};if(m[k]?.en===v||dado.has(v.trim())&&!ESP.has(v.trim())){if(!pend)hay=true;continue}const t=texto(v);if(t!==null&&t!==v){m[k]={es:v,en:t};antesA.set(e,m);e.setAttribute(k,t)}if(t!==null&&!pend)hay=true}
 const l=pend?'es':hay?'en':'';if(l&&(e.closest('[lang]')?.getAttribute('lang')||'es')!==l&&(!e.hasAttribute('lang')||e.dataset.ing)){e.setAttribute('lang',l);e.dataset.ing='1'}}
const todo=r=>{if(r.nodeType!==1)return;elem(r);for(const e of r.querySelectorAll('*'))elem(e)};
function mira(L){const E=new Set();for(const m of L){if(m.type==='childList'){if(m.addedNodes.length)E.add(m.target);for(const n of m.addedNodes)if(n.nodeType===1&&n.isConnected)todo(n)}else E.add(m.type==='attributes'?m.target:m.target.parentElement)}
 ojo?.takeRecords();for(const e of E)if(e?.isConnected)elem(e);ojo?.takeRecords()}
const glosario=Object.fromEntries(GLOE.trim().split('\n').map(l=>{const [k,t,c]=signo(l).split('=>');return [k,{t,c}]}));
// una copia, una descarga o el pie de una imagen: cada celda y cada frase que tiene traducción; la mención del INE se deja como él la pide
const copia=t=>t.split('\n').map(l=>l.split('\t').map(x=>{if(/^https?:/.test(x))return x;if(!LET.test(x))return signo(x);const r=dado.has(x.trim())?x:texto(x);if(r!==null&&!/Seccionado cedido/.test(x))return r;
 return x.split(/(?<=\.) (?=\p{Lu})/u).map(y=>/^Seccionado cedido/.test(y)?y:texto(y)??y).join(' ')}).join('\t')).join('\n');
return {texto,norma,glosario,copia,
 on(){if(ojo)return;ojo=new MutationObserver(mira);todo(document.body);ojo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})},
 off(){if(!ojo)return;ojo.disconnect();ojo=null;
  for(const e of document.body.querySelectorAll('*')){const m=antesA.get(e);if(m)for(const [k,x] of Object.entries(m))if(e.getAttribute(k)===x.en)e.setAttribute(k,x.es);antesA.delete(e);
   for(const n of e.childNodes)if(n.nodeType===3){const a=antes.get(n);if(a&&a.en===n.data)n.data=a.es;antes.delete(n)}if(e.dataset.ing){e.removeAttribute('lang');delete e.dataset.ing}}},
 // lo que se ha visto sin traducción, con las veces, y de un párrafo, las frases que le faltan
 faltan:()=>[...falta].sort((a,b)=>b[1]-a[1]),sueltas:q=>{const p=parte(q);return p.length>1?p.filter(x=>T(x)===null):[q]}}})();
