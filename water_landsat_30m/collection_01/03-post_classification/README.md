# 03 · Post-classification / Postclasificación

| Step / Paso | File / Archivo | Input / Entrada | Output / Salida | EN | ES |
|---|---|---|---|---|---|
| 3.1 | `Map003_vectors` | `clasificacion-02` | `01-VECT-02` | Water objects as vectors per year and grid, with statistics per polygon. | Objetos de agua vectorizados por año y grilla, con estadísticas por polígono. |
| 3.2 | `Map004_mask` | `clasificacion-02` + `01-VECT-02` | `02A-mask-02` | Masks and refinement rules (imports Map001). | Máscaras y reglas de refinamiento (importa Map001). |
| 3.3 | `Map005_fill_gap` | `02-mask-02` | `03-gap-02` | Temporal gap filling with 5-year windows. | Relleno de vacíos temporales con ventanas de 5 años. |

Base path / Ruta base: `projects/mapbiomas-paraguay/assets/WATER/COLLECTION-1/01-RESULT/` (`POSTPROCESSING/` for the outputs / para las salidas).

> Map004 loads `users/atodopulmongis04/mapbiomas_agua_py_atp:2026/Map001_module_month_water_py_vRA`. / Map004 carga la versión `vRA` 2026 del módulo.

> Map004 writes `02A-mask-02` while Map005 reads `02-mask-02` (open point 2 in [SOURCES.md](../SOURCES.md)). / Map004 escribe `02A-mask-02` y Map005 lee `02-mask-02`.

Origin / Origen: `MB_Agua_final:Publi_/`.
