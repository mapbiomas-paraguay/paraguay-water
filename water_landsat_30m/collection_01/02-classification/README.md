# 02 · Classification / Clasificación

| Step / Paso | File / Archivo | EN | ES |
|---|---|---|---|
| 2.1 | `Map001_module_month_water_py` | **Module**, not an export: Landsat C2 L2 collections (1985–2025), harmonization, cloud masking, SMA fractions, SWSC and monthly/annual temporal functions. | **Módulo**, no exporta: colecciones Landsat, armonización, máscara de nubes, SMA, SWSC y funciones temporales. |
| 2.2 | `Map002_month_probability` | Main runner: imports Map001, loops over years and grids, computes the monthly classification and exports it. | Ejecutor principal: importa Map001, recorre años y grillas, calcula y exporta la clasificación mensual. |

**Key parameters / Parámetros clave (Map002):** `years`, grid, `version` = 3, `fill_gap_month` / `fill_gap_year` = 0.5 / 0.5, `slppost2_corte` = 1, `p_img_month_gt` / `p_img_month_lte` = 0.67 / 0.4, `ExportAgua` (`false` by default: set it to `true` to export / en `false` por defecto: ponerlo en `true` para exportar).

> Map002 loads Map001 with `require('users/atodopulmongis04/mapbiomas_agua_py_atp:Publi/Map001_module_month_water_py')`. The file in this folder is the same module, kept as reference: a GitHub link cannot replace `require()`. / Map002 carga Map001 desde el repositorio del equipo; el archivo de esta carpeta es el mismo módulo, como referencia.

> Map002 exports to `COLLECTION-1/00-BETA/classification_test/`; the next steps read `01-RESULT/clasificacion-02` (open point 1 in [SOURCES.md](../SOURCES.md)). / Map002 exporta a `00-BETA/classification_test/` y los pasos siguientes leen `01-RESULT/clasificacion-02`.

Origin / Origen: `MB_Agua_final:Publi_/`.
