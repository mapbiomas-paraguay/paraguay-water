# SOURCES — Traceability of Collection 1 scripts / Trazabilidad de los scripts de la Colección 1

**EN** · This folder holds the final organization of Collection 1, reviewed with the Water focal point (Regino Acosta) on 16/12/2026. Steps 1, 2, 3 and 5 are the `Publi_` versions of the Google Earth Engine repository `users/reginoa579/MB_Agua_final`; step 4 (integration) uses the two final export scripts prepared by the Water team. Script names drop the GEE suffix `(copy)`; the GEE scripts have **no extension** and the two integration scripts keep their `.js` extension. Git stores them with LF line endings; the SHA-256 is computed on that content. The team's collaborative repository is `users/atodopulmongis04/mapbiomas_agua_py_atp`.

**ES** · Esta carpeta tiene la organización final de la Colección 1, revisada con el punto focal de Agua (Regino Acosta) el 16/12/2026. Los pasos 1, 2, 3 y 5 son las versiones `Publi_` del repositorio GEE `users/reginoa579/MB_Agua_final`; el paso 4 (integración) usa los dos scripts finales de exportación preparados por el equipo de Agua. Los nombres no llevan el sufijo `(copy)` de GEE; los scripts GEE **no tienen extensión** y los dos de integración conservan su extensión `.js`. Git los guarda con saltos de línea LF; el SHA-256 se calcula sobre ese contenido. El repositorio colaborativo del equipo es `users/atodopulmongis04/mapbiomas_agua_py_atp`.

## Step → file → origin / Paso → archivo → origen

| Step / Paso | File in this repo / Archivo en el repo | Origin / Origen | Content vs. origin / Contenido frente al origen | Lines | SHA-256 (12) |
|---|---|---|---|---:|---|
| 1.1 | [`01-preparation/001-create-bigGrids`](01-preparation/001-create-bigGrids) | `MB_Agua_final:Publi_/Tools/001-create-bigGrids (copy)` | Identical / Idéntico | 194 | `520291f4eb2d` |
| 1.2 | [`01-preparation/002-create-Shademask-v03`](01-preparation/002-create-Shademask-v03) | `MB_Agua_final:Publi_/Tools/002-create-Shademask-v03 (copy)` | Identical / Idéntico | 336 | `099c71c8465a` |
| 1.3 | [`01-preparation/003-create-slppost-v03`](01-preparation/003-create-slppost-v03) | `MB_Agua_final:Publi_/Tools/003-create-slppost-v03 (copy)` | Identical / Idéntico | 147 | `bbcc9690c8fb` |
| 2.1 | [`02-classification/Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) | `MB_Agua_final:Publi_/Map001_module_month_water_py (copy)` | Identical / Idéntico | 1086 | `199be2a31dd0` |
| 2.2 | [`02-classification/Map002_month_probability`](02-classification/Map002_month_probability) | `MB_Agua_final:Publi_/Map002_month_probability (copy)` | Identical / Idéntico | 1040 | `52f161d8d829` |
| 3.1 | [`03-post_classification/Map003_vectors`](03-post_classification/Map003_vectors) | `MB_Agua_final:Publi_/Map003_vectors (copy)` | Identical / Idéntico | 603 | `2397d90a5bd8` |
| 3.2 | [`03-post_classification/Map004_mask`](03-post_classification/Map004_mask) | `MB_Agua_final:Publi_/Map004_mask (copy)` | Identical / Idéntico | 8505 | `464f83d5a340` |
| 3.3 | [`03-post_classification/Map005_fill_gap`](03-post_classification/Map005_fill_gap) | `MB_Agua_final:Publi_/Map005_fill_gap (copy)` | Identical / Idéntico | 589 | `b1fcb363cf91` |
| 4.1 · 6.1 | [`04-integration/Paraguay_Monthly_Water_Export.js`](04-integration/Paraguay_Monthly_Water_Export.js) | Water team (review with the focal point) / Equipo de Agua (revisión con el punto focal) | Final export script (Format B, monthly); replaces / Script final de exportación (Formato B, mensual); reemplaza a `Publi_/PostProssesing/EXPORT_ASSET_Integracion_Mensual_v2 (copy)` | 220 | `dbff38f4fc88` |
| 4.2 · 6.2 | [`04-integration/Paraguay_Annual_Water_Export.js`](04-integration/Paraguay_Annual_Water_Export.js) | Water team (review with the focal point) / Equipo de Agua (revisión con el punto focal) | Final export script (Format A, annual); replaces / Script final de exportación (Formato A, anual); reemplaza a `Publi_/PostProssesing/EXPORT_ASSET_Integracion_Anual_v2 (copy)` | 163 | `c21814e2ef2a` |
| 5.1 | [`05-statistics/004_Stats_Subregiones_mes_col1`](05-statistics/004_Stats_Subregiones_mes_col1) | `MB_Agua_final:Publi_/Tools/004_Stats_Subregiones_mes_col1 (copy) (copy)` | Same code without the unused `frontera` import geometry / Mismo código sin la geometría importada `frontera`, que no se usa | 305 | `0d51ddf4e6d4` |

## Shared modules loaded at run time / Módulos que se cargan al ejecutar

| Module / Módulo | Used by / Usado por | Note / Nota |
|---|---|---|
| `users/atodopulmongis04/mapbiomas_agua_py_atp:Publi/Map001_module_month_water_py` | Map002 (2.2) | Same content as [`02-classification/Map001_module_month_water_py`](02-classification/Map001_module_month_water_py). Map002 loads it **from the team repository**; a GitHub link cannot replace `require()`. / Mismo contenido que la copia de `02-classification/`. Map002 lo carga desde el repositorio del equipo; un enlace de GitHub no reemplaza a `require()`. |
| `users/atodopulmongis04/mapbiomas_agua_py_atp:2026/Map001_module_month_water_py_vRA` | Map004 (3.2) | Map004 still points to the 2026 `vRA` version of the module. / Map004 sigue apuntando a la versión `vRA` de 2026 del módulo. |

## Main data assets / Assets de datos principales

Prefix / Prefijo `PY` = `projects/mapbiomas-paraguay/assets/WATER`

| Role / Rol | Asset |
|---|---|
| Landsat 5/7/8/9 Collection 2 Level 2 | `LANDSAT/LT05/C02/T1_L2`, `LANDSAT/LE07/C02/T1_L2`, `LANDSAT/LC08/C02/T1_L2`, `LANDSAT/LC09/C02/T1_L2` |
| DEM | `USGS/SRTMGL1_003` |
| BigGrids | `PY/AUXILIARY_DATA/VECTOR/biggrids-paraguay` · `PY/AUXILIARY_DATA/VECTOR/biggrids-paraguay_geomLim` |
| Boundaries / Límites | `PY/AUXILIARY_DATA/geometria_limite_py` · `PY/AUXILIARY_DATA/Territories/PY_LEVEL_1` · `PY/AUXILIARY_DATA/POLITICAL_LEVEL_2` |
| Regions raster / Raster de regiones | `PY/AUXILIARY_DATA/regiones_py_raster_30m` |
| Shade mask / Máscara de sombras | `PY/AUXILIARY_DATA/RASTER/shademask2_v3` |
| SLPPOST | `PY/AUXILIARY_DATA/RASTER/slppost2_30_v3` |
| Monthly classification / Clasificación mensual | `PY/COLLECTION-1/01-RESULT/clasificacion-02` |
| Water objects / Objetos de agua | `PY/COLLECTION-1/01-RESULT/POSTPROCESSING/01-VECT-02` |
| Masks / Máscaras | `PY/COLLECTION-1/01-RESULT/POSTPROCESSING/02A-mask-02` (written by Map004 / escrita por Map004) · `02-mask-02` (read by Map005 and 004_Stats / leída por Map005 y 004_Stats) |
| Gap filling | `PY/COLLECTION-1/01-RESULT/POSTPROCESSING/03-gap-02` |
| Monthly integration / Integración mensual | `PY/COLLECTION-1/INTEGRATION/paraguay-col1-water-monthly-v1` |
| Annual integration / Integración anual | `PY/COLLECTION-1/INTEGRATION/paraguay-col1-water-annual-v1` |
| Public products (ATBD) / Productos públicos | `projects/mapbiomas-public/assets/paraguay/water/collection1/mapbiomas_paraguay_collection1_water-monthly-v1` · `..._water-annual-v1` |
| Comparison / Comparación | `JRC/GSW1_4/MonthlyHistory`, `JRC/GSW1_4/YearlyHistory`, MapBiomas Paraguay LULC Collection 2 integration |

## Open points / Puntos abiertos

Recorded without changing the code. / Se registran sin modificar el código.

1. **Map002 → `clasificacion-02`:** Map002 exports to `COLLECTION-1/00-BETA/classification_test` (`ExportAgua: false` by default), while Map003, Map004 and 004_Stats read `01-RESULT/clasificacion-02`. The consolidation step between them is not documented. / Map002 exporta a `00-BETA/classification_test` (con `ExportAgua: false` por defecto) y los pasos siguientes leen `01-RESULT/clasificacion-02`; el paso de consolidación no está documentado.
2. **Mask path / Ruta de máscara:** Map004 writes `02A-mask-02`; Map005 and 004_Stats read `02-mask-02`. Not unified without evidence. / Map004 escribe `02A-mask-02`; Map005 y 004_Stats leen `02-mask-02`. No se unifican sin evidencia.
3. **Module version / Versión del módulo:** Map002 loads `Publi/Map001_module_month_water_py` and Map004 loads `2026/Map001_module_month_water_py_vRA`. / Map002 y Map004 cargan versiones distintas del módulo Map001.
4. **Frequency and transitions / Frecuencia y transiciones:** listed as products in the ATBD; no script in this set generates them. / No hay script que los genere en este conjunto.
5. **Inherited comments / Comentarios heredados:** the header of `Paraguay_Monthly_Water_Export.js` still mentions a Bolivia destination path and a year split among operators; the active `EXPORT_ROOT` is the Paraguay one. Map003 and Map004 keep import geometries from other countries. / El encabezado del script mensual aún menciona una ruta de Bolivia y un reparto de años; el `EXPORT_ROOT` activo es el de Paraguay.

## Automatic review / Revisión automática

- **Credentials / Credenciales:** none found (no keys, tokens, service-account JSON or passwords). `nextPageToken` in Map004 is GEE asset-listing pagination, not a credential. / No se encontraron; `nextPageToken` es paginación de GEE.
- **`.getInfo()`:** used only once, in Map003. The Good Practices Guide discourages it inside processing. / Se usa una sola vez, en Map003. La Guía de Buenas Prácticas lo desaconseja en procesos.
