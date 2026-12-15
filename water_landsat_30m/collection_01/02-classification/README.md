# 02 · Classification / Clasificación

| Step / Paso | File / Archivo | EN | ES |
|---|---|---|---|
| 2.1 | `Map001_module_month_water_py_vRA (copy)` | **Module**, not an export: Landsat C2 L2 collections (1985–2025), harmonization, cloud masking, SMA fractions, SWSC and monthly/annual temporal functions. | **Módulo**, no exporta: colecciones Landsat, armonización, máscara de nubes, SMA, SWSC y funciones temporales. |
| 2.2 | `Map002_month_probabilty_v01_py_vRA (copy)` | Main runner: imports Map001, loops over years and grids, computes the monthly classification and exports it. | Ejecutor principal: importa Map001, recorre años y grillas, calcula y exporta la clasificación mensual. |

**Key parameters / Parámetros clave (Map002):** `years`, grid, `version` = 3, `fill_gap_month` / `fill_gap_year` = 0.5 / 0.5, `slppost2_corte` = 1, `p_img_month_gt` / `p_img_month_lte` = 0.67 / 0.4, `ExportAgua`.

> Map002 loads Map001 with `require('users/atodopulmongis04/mapbiomas_agua_py_atp:2026/Map001_module_month_water_py_vRA')`. The file in this folder is the reference copy. / Map002 carga Map001 desde el repositorio del equipo; el archivo de esta carpeta es la copia de referencia.

> In GEE the name of Map002 ends with a space; it was removed here so the repository can be cloned on Windows. / En GEE el nombre de Map002 termina con un espacio; aquí se quitó para poder clonar en Windows.
