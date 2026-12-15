# SOURCES — Traceability of Collection 1 scripts / Trazabilidad de los scripts de la Colección 1

**EN** · Every script in this folder is an exact copy of the Google Earth Engine repository `users/reginoa579/MB_Agua_final`. Files keep their GEE names, including `(copy)`, and have **no extension**. Git stores them with LF line endings; the SHA-256 is computed on that content. The team's collaborative repository is `users/atodopulmongis04/mapbiomas_agua_py_atp`.

**ES** · Cada script de esta carpeta es una copia exacta del repositorio GEE `users/reginoa579/MB_Agua_final`. Los archivos conservan su nombre de GEE, incluido `(copy)`, y **no tienen extensión**. Git los guarda con saltos de línea LF; el SHA-256 se calcula sobre ese contenido. El repositorio colaborativo del equipo es `users/atodopulmongis04/mapbiomas_agua_py_atp`.

> **Only name change / Único cambio de nombre:** in GEE, `Prod_/Map002_month_probabilty_v01_py_vRA (copy)␠` ends with a space (␠). Windows cannot create that name, so here it is saved without the trailing space. / En GEE ese nombre termina con un espacio; Windows no lo admite, así que aquí se guarda sin el espacio final.

> The snapshot links are the ones listed in the execution guide; GEE links require read access to the repository (requested from the Water team). / Los enlaces *snapshot* son los de la guía de ejecución; los enlaces a GEE requieren acceso de lectura (se pide al equipo de Agua).

## Step → file → GEE origin / Paso → archivo → origen en GEE

`Prod_` = production scripts used for the historical series / scripts de producción. `Publi_` = adapted and cleaned versions / versiones adaptadas y depuradas. `ref` = kept as technical reference in [`publi_adapted/`](publi_adapted/).

| Step / Paso | File in this repo / Archivo en el repo | GEE origin (`MB_Agua_final`) | Lines | SHA-256 (12) |
|---|---|---|---:|---|
| 1.1 | [`01-preparation/001-create-bigGrids (copy)`](<01-preparation/001-create-bigGrids (copy)>) | `Prod_/Tools/001-create-bigGrids (copy)` · [snapshot](https://code.earthengine.google.com/c29877ef3e92c84831af40d7b17c0f11) | 56 | `3daf6e2bc59b` |
| 1.2 | [`01-preparation/002-create-Shademask-v03 (copy)`](<01-preparation/002-create-Shademask-v03 (copy)>) | `Prod_/Tools/002-create-Shademask-v03 (copy)` · [snapshot](https://code.earthengine.google.com/d2cc15176b986bb535914899476b4a09) | 94 | `c751f3a9ccc1` |
| 1.3 | [`01-preparation/002-create-slppost-v03 (copy)`](<01-preparation/002-create-slppost-v03 (copy)>) | `Prod_/Tools/002-create-slppost-v03 (copy)` · [snapshot](https://code.earthengine.google.com/329ef566056f4918579284d73ce87271) | 95 | `be6d222bb15f` |
| 2.1 | [`02-classification/Map001_module_month_water_py_vRA (copy)`](<02-classification/Map001_module_month_water_py_vRA (copy)>) | `Prod_/Map001_module_month_water_py_vRA (copy)` · [snapshot](https://code.earthengine.google.com/49584e948832ce19f218a188c1ba8b95) | 740 | `87a39591a055` |
| 2.2 | [`02-classification/Map002_month_probabilty_v01_py_vRA (copy)`](<02-classification/Map002_month_probabilty_v01_py_vRA (copy)>) | `Prod_/Map002_month_probabilty_v01_py_vRA (copy)␠` · [snapshot](https://code.earthengine.google.com/9b551d4c984d3a3fa984a8ad9088d1c2) | 686 | `e53da2d9c96e` |
| 3.1 | [`03-post_classification/Map003_vectors (copy)`](<03-post_classification/Map003_vectors (copy)>) | `Prod_/Map003_vectors (copy)` · [snapshot](https://code.earthengine.google.com/2c46b1dfc4b74128b33abe16ba004786) | 233 | `0e350e3b3b8e` |
| 3.2 | [`03-post_classification/Map004_mask (copy)`](<03-post_classification/Map004_mask (copy)>) | `Prod_/Map004_mask (copy)` · [snapshot](https://code.earthengine.google.com/7819c9e155e4dc4b9d9ff4595d3c391d) | 8420 | `0d4100e63ca3` |
| 3.3 | [`03-post_classification/Map005_gap_v3 (copy)`](<03-post_classification/Map005_gap_v3 (copy)>) | `Prod_/Map005_gap_v3 (copy)` · [snapshot](https://code.earthengine.google.com/acd7a374c81f419250aa62eeb0194133) | 193 | `d19f53dc8429` |
| 4.1 · 6.1 | [`04-integration/EXPORT_ASSET_Integracion_Mensual_v2 (copy)`](<04-integration/EXPORT_ASSET_Integracion_Mensual_v2 (copy)>) | `Publi_/PostProssesing/EXPORT_ASSET_Integracion_Mensual_v2 (copy)` · [snapshot](https://code.earthengine.google.com/13fa83a74aa25649233f20d711947e42) | 355 | `77fab8b7d4ed` |
| 4.2 · 6.2 | [`04-integration/EXPORT_ASSET_Integracion_Anual_v2 (copy)`](<04-integration/EXPORT_ASSET_Integracion_Anual_v2 (copy)>) | `Publi_/PostProssesing/EXPORT_ASSET_Integracion_Anual_v2 (copy)` · [snapshot](https://code.earthengine.google.com/5745b5d895653dbf6a7488ebc153cdee) | 302 | `c9727c59f6c3` |
| 4.3 | [`04-integration/Map002_visualizer_py_04_1985_2025 (copy)`](<04-integration/Map002_visualizer_py_04_1985_2025 (copy)>) | `Prod_/Map002_visualizer_py_04_1985_2025 (copy)` · [snapshot](https://code.earthengine.google.com/3a50e796ace92cefeceac0f9a5402e9c) | 566 | `114aa950ddd0` |
| 5.1 | [`05-statistics/004_Stats_Subregiones_mes_col1 (copy)`](<05-statistics/004_Stats_Subregiones_mes_col1 (copy)>) | `Prod_/Tools/004_Stats_Subregiones_mes_col1 (copy)` · [snapshot](https://code.earthengine.google.com/70be1b5c69c0161458b66bae58e441b8) | 266 | `ec4f72f4d861` |
| ref | [`publi_adapted/Map001_module_month_water_py (copy)`](<publi_adapted/Map001_module_month_water_py (copy)>) | `Publi_/Map001_module_month_water_py (copy)` | 1086 | `199be2a31dd0` |
| ref | [`publi_adapted/Map002_month_probability (copy)`](<publi_adapted/Map002_month_probability (copy)>) | `Publi_/Map002_month_probability (copy)` | 1040 | `52f161d8d829` |
| ref | [`publi_adapted/Map003_vectors (copy)`](<publi_adapted/Map003_vectors (copy)>) | `Publi_/Map003_vectors (copy)` | 603 | `2397d90a5bd8` |
| ref | [`publi_adapted/Map004_mask (copy)`](<publi_adapted/Map004_mask (copy)>) | `Publi_/Map004_mask (copy)` | 8505 | `464f83d5a340` |
| ref | [`publi_adapted/Map005_fill_gap (copy)`](<publi_adapted/Map005_fill_gap (copy)>) | `Publi_/Map005_fill_gap (copy)` | 589 | `b1fcb363cf91` |
| ref | [`publi_adapted/Tools/001-create-bigGrids (copy)`](<publi_adapted/Tools/001-create-bigGrids (copy)>) | `Publi_/Tools/001-create-bigGrids (copy)` | 194 | `520291f4eb2d` |
| ref | [`publi_adapted/Tools/002-create-Shademask-v03 (copy)`](<publi_adapted/Tools/002-create-Shademask-v03 (copy)>) | `Publi_/Tools/002-create-Shademask-v03 (copy)` | 336 | `099c71c8465a` |
| ref | [`publi_adapted/Tools/003-create-slppost-v03 (copy)`](<publi_adapted/Tools/003-create-slppost-v03 (copy)>) | `Publi_/Tools/003-create-slppost-v03 (copy)` | 147 | `bbcc9690c8fb` |
| ref | [`publi_adapted/Tools/004_Stats_Subregiones_mes_col1 (copy) (copy)`](<publi_adapted/Tools/004_Stats_Subregiones_mes_col1 (copy) (copy)>) | `Publi_/Tools/004_Stats_Subregiones_mes_col1 (copy) (copy)` | 441 | `a0ad0f70d54c` |

## Shared modules loaded at run time / Módulos que se cargan al ejecutar

| Module / Módulo | Used by / Usado por | Note / Nota |
|---|---|---|
| `users/atodopulmongis04/mapbiomas_agua_py_atp:2026/Map001_module_month_water_py_vRA` | Map002 (2.2), Map004 (3.2) | Map002 and Map004 load Map001 **from the team repository**, not from `MB_Agua_final`. The copy in `02-classification/` is the reference. / Map002 y Map004 cargan Map001 desde el repositorio del equipo. |
| `users/schirmbeckj/MBAguaConeSul:Map001_module_month_water_py` | Map002_visualizer (4.3) | Module of the MapBiomas Water Cono Sur network. / Módulo de MapBiomas Agua Cono Sur. |
| `users/gena/packages:palettes` | 002-create-slppost-v03 (1.3) | Colour palettes. / Paletas. |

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
| Masks / Máscaras | `PY/COLLECTION-1/01-RESULT/POSTPROCESSING/02A-mask-02` (Prod_ Map004) · `02-mask-02` (Map005) |
| Gap filling | `PY/COLLECTION-1/01-RESULT/POSTPROCESSING/03-gap-02` |
| Monthly integration / Integración mensual | `PY/COLLECTION-1/INTEGRATION/paraguay-col1-water-monthly-v1` |
| Annual integration / Integración anual | `PY/COLLECTION-1/INTEGRATION/paraguay-col1-water-annual-v1` |
| Public products (ATBD) / Productos públicos | `projects/mapbiomas-public/assets/paraguay/water/collection1/mapbiomas_paraguay_collection1_water-monthly-v1` · `..._water-annual-v1` |
| Comparison / Comparación | `JRC/GSW1_4/MonthlyHistory`, `JRC/GSW1_4/YearlyHistory`, MapBiomas Paraguay LULC Collection 2 integration |

## Open points recorded in the operational guide / Puntos abiertos registrados en la guía operativa

Recorded without changing the code. Source: [`docs/Guia_operativa_MapBiomas_Agua_Paraguay_Coleccion_1.pdf`](docs/Guia_operativa_MapBiomas_Agua_Paraguay_Coleccion_1.pdf). / Se registran sin modificar el código.

1. **Map002 → `clasificacion-02`:** Map002 exports to `00-BETA/classification_test`, while Map003 and Map004 read `01-RESULT/clasificacion-02`. The consolidation step between them is not documented. / El paso de consolidación no está documentado.
2. **Mask path / Ruta de máscara:** Prod_ Map004 writes `02A-mask-02`; Map005 reads `02-mask-02`. Not unified without evidence. / No se unifican sin evidencia.
3. **Regions raster / Raster de regiones:** confirmed `regiones_py_raster_30m` vs `geometria_limite_py_raster` in code. / Confirmar si son dos assets distintos.
4. **Frequency and transitions / Frecuencia y transiciones:** listed as products in the ATBD; no script in this set generates them. / No hay script que los genere en este conjunto.
5. **Inherited geometries / Geometrías heredadas:** Map003 and Map004 keep import geometries and comments from other countries (RAISG/Bolivia); only the active Paraguay paths apply. / Solo aplican las rutas activas de Paraguay.

## Automatic review / Revisión automática

- **Credentials / Credenciales:** none found (no keys, tokens, service-account JSON or passwords). `nextPageToken` in Map004 is GEE asset-listing pagination, not a credential. / No se encontraron; `nextPageToken` es paginación de GEE.
- **`.getInfo()`:** used in Map003, Map004, Map005, Map002_visualizer and 004_Stats (Prod_), mostly to build year lists. The Good Practices Guide discourages it inside processing. / La Guía de Buenas Prácticas lo desaconseja en procesos.
