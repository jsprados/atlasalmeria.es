# Auditoría 6 (26-12-2026): contornos de sección corregidos (H01)

En algunos seccionados de 2011 a 2022, el fichero del INE da a un código de sección el contorno de la sección vecina o pone la linde en otro sitio, y un fichero posterior lo arregla. Pasa en catorce grupos de secciones de nueve municipios. Las fuentes que asignan la población por el código (Atlas de renta, Padrón, nacionalidad del Padrón y elecciones) se dibujaban en el polígono de otra sección, y sus densidades salían de una superficie ajena. Las que la asignan por el contorno (Censo Anual, SERPAVI, viviendas turísticas y EPABRA) estaban bien. Por eso el arreglo va por fuente: «2016c» es el seccionado de 2016 con los contornos corregidos y solo lo usan las primeras.

| Script | Qué hace | Necesita |
|---|---|---|
| `direcciones.py` | Direcciones con coordenadas de la provincia (281.775): las del Sistema Cartográfico Nacional que distribuyen OpenAddresses y Overture Maps (CC BY 4.0) | Red, pyarrow, pyproj, requests y shapely. El fichero que escribe no se sube |
| `contornos_corregidos.py` | La lista de casos (`CASOS`), de dónde sale cada contorno y las cartografías «2011c» a «2022c» y «2022f»: polígonos, superficies, casado de cada fuente y cambios de contorno | Los zip del seccionado, shapely, pyproj y pyshp |
| `prueba_portales.py` | El criterio y su prueba: sitúa los portales del callejero del INE de cada año y cuenta cuántos caen en el contorno de su sección. Se para si `CASOS` no es exactamente lo que cumple el criterio | Los zip del seccionado, los del callejero y las direcciones |
| `prueba_contornos.py` | Contraste con otra fuente: población de la malla de 250 m del IECA dentro de cada contorno frente a la del Padrón, y calles que siguen en cada código. Escribe el reparto entre códigos y contornos que usan los pesos de EPABRA y la zona a medida | Los zip del seccionado, los del callejero y las mallas |

`contornos_corregidos.py` y las dos pruebas escriben en `construir/insumos/contornos_corregidos.json`. El primero escribe además los polígonos (`geo/seccion_anual.json`), las superficies, el casado de cada fuente (`datos/manifiesto.json`) y los cambios de contorno (`datos/cambios_seccionado.json`); `prueba_portales.py`, la parte de los portales que queda fuera, que es lo que dice la ficha, y el bloque «contornos» de `datos/comprobaciones.json`, que es lo que enseña Método.

## Orden

Con los zip del seccionado en `ZIPS`, los del callejero en `CALLEJEROS` y las mallas en `MALLAS`, desde la raíz del repositorio:

```
python3 scripts/atlas-auditoria6/direcciones.py . direcciones_04.csv.gz
python3 scripts/atlas-auditoria6/contornos_corregidos.py ZIPS .
python3 scripts/atlas-auditoria6/prueba_portales.py ZIPS CALLEJEROS direcciones_04.csv.gz .
python3 scripts/atlas-auditoria6/prueba_contornos.py ZIPS CALLEJEROS MALLAS .
python3 scripts/atlas-auditoria5/territorio_anual.py ZIPS . 2026 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024
python3 construir/todo.py --salida CARPETA && python3 construir/actualiza.py --salida CARPETA --escribe
python3 construir/ambitos.py --escribe && python3 construir/compendios.py --escribe
```

`prueba_portales.py` va siempre después de `contornos_corregidos.py`, porque completa lo que este escribe en el manifiesto. La cadena se repite hasta que no quedan diferencias.

## Cuándo se repite

- Con cada seccionado nuevo del INE: puede arreglar un contorno que hoy no tiene con qué corregirse (Roquetas de Mar 01-010, con 104 de sus 181 portales fuera en 2026) o traer uno mal puesto. Hay que añadir el año a `ANIOS` en `prueba_portales.py`; si aparece un caso, el script lo nombra y se para.
- La regla E18 de `herramientas/comprueba_repositorio.py` avisa sin estos ficheros: da error si la superficie de una sección del Atlas o del Padrón salta de un seccionado a otro y nadie lo ha revisado (`REVISADOS`).

## Fuentes

- Seccionado: `https://www.ine.es/prodyser/cartografia/seccionado_<año>.zip`. Seccionado cedido por el Instituto Nacional de Estadística.
- Callejero del Censo Electoral: `https://www.ine.es/prodyser/callejero/caj_esp/caj_esp_01<año>.zip`, edición de enero de cada año.
- Direcciones: Overture Maps, tema «addresses», publicación 2026-12-16.0, conjunto `es/countrywide` de OpenAddresses, con datos de scne.es, CC BY 4.0.
- Malla de población de 250 m: IECA, datos espaciales de la malla estadística de Andalucía, CC BY 4.0.
