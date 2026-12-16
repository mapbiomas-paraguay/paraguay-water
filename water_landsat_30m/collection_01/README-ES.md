# MapBiomas Agua Paraguay · Colección 1 (1985–2025)

[English](README.md) · **Español**

Scripts y guía de ejecución usados para producir la **Colección 1 de agua superficial de Paraguay**: mapas mensuales y anuales de enero de 1985 a diciembre de 2025, con imágenes Landsat 5, 7, 8 y 9 (Collection 2, nivel 2) a 30 m, procesados en Google Earth Engine.

El método combina un análisis espectral de mezcla (SMA) con el índice de pertenencia difusa al agua SWSC, umbrales condicionados por la topografía (SLPPOST) y una máscara de sombras, sobre 12 BigGrids que cubren el país. Los resultados mensuales se vectorizan, se refinan con máscaras, se completan con relleno temporal (*gap filling*) y se integran en productos nacionales. El fundamento metodológico está en el ATBD de MapBiomas Agua Paraguay, Colección 1.

> Estructura revisada con el punto focal de Agua el 16/12/2026. El origen de cada script y su SHA-256 están en [SOURCES.md](SOURCES.md).

---

## 1. Flujo de trabajo

```mermaid
flowchart LR
    subgraph P1["01 · Preparación (GEE)"]
        A1["1.1 BigGrids"] --> A2["1.2 Máscara de sombras"] --> A3["1.3 SLPPOST (SRTM)"]
    end
    subgraph P2["02 · Clasificación (GEE)"]
        B1["2.1 Map001<br/>módulo Landsat · SMA · SWSC"] -. "require()" .-> B2["2.2 Map002<br/>clasificación mensual<br/>por año y grilla"]
        B2 --> B3["2.3 Revisión y<br/>consolidación<br/>clasificacion-02"]
    end
    subgraph P3["03 · Postclasificación (GEE)"]
        C1["3.1 Map003<br/>vectorización"] --> C2["3.2 Map004<br/>máscaras"] --> C3["3.3 Map005<br/>gap filling"]
    end
    subgraph P4["04 · Integración"]
        D1["4.1 Mensual<br/>1 imagen por mes<br/>valor = mes"]
        D2["4.2 Anual<br/>1 banda por año<br/>agua ≥ 6 meses"]
    end
    subgraph P5["05 · Estadísticas (CSV)"]
        E1["5.1 Superficie por subregión"] --> E2["5.2 Revisión por período y región"]
    end
    subgraph P6["06 · Publicación (equipo Brasil)"]
        F1["6.1–6.2 Copia a mapbiomas-public<br/>y permisos públicos"]
    end
    A3 --> B2
    B3 --> C1
    C3 --> D1
    C3 --> D2
    D1 --> F1
    D2 --> F1
    C3 --> E1
```

Los diagramas editables, con responsables y assets, están en [`docs/diagrams/`](docs/diagrams/).

## 2. Antes de empezar

- Cuenta de Google Earth Engine con escritura en `projects/mapbiomas-paraguay/assets/WATER` (en adelante `PY`) o en tu propio proyecto.
- Los scripts no tienen extensión: se copia el contenido de cada archivo en un script nuevo del Code Editor de GEE.
- **Map001 es un módulo.** Map002 y Map004 lo cargan con `require()` desde `users/atodopulmongis04/mapbiomas_agua_py_atp`. Si no tenés acceso a ese repositorio, subí [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) a tu repositorio GEE y cambiá la ruta del `require()` en los dos scripts.
- Si exportás a otro proyecto, cambiá el prefijo `projects/mapbiomas-paraguay/assets/WATER` en todos los scripts.

## 3. Paso a paso

Ejecutá los pasos en este orden. Cada paso usa como entrada la salida del anterior.

| Paso | Script | Entrada → salida (`PY/…`) | Qué ajustar antes de ejecutar |
|---|---|---|---|
| 1.1 | [`001-create-bigGrids`](01-preparation/001-create-bigGrids) | límite nacional → `AUXILIARY_DATA/VECTOR/biggrids-paraguay` | Nada; se ejecuta una vez por colección. |
| 1.2 | [`002-create-Shademask-v03`](01-preparation/002-create-Shademask-v03) | SRTM → `AUXILIARY_DATA/RASTER/shademask2_v3` | Nada; validar visualmente antes de exportar. |
| 1.3 | [`003-create-slppost-v03`](01-preparation/003-create-slppost-v03) | SRTM → `AUXILIARY_DATA/RASTER/slppost2_30_v3` | Nada; validar visualmente antes de exportar. |
| 2.1 | [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) | — (módulo) | No se ejecuta; ver «Antes de empezar». |
| 2.2 | [`Map002_month_probability`](02-classification/Map002_month_probability) | Landsat + 1.1–1.3 → `COLLECTION-1/00-BETA/classification_test/` | `years`, grilla, y `ExportAgua: true` (viene en `false`). Probar primero con una grilla y un año. |
| 2.3 | *(manual)* | `00-BETA/classification_test/` → `COLLECTION-1/01-RESULT/clasificacion-02` | Revisar la clasificación y dejarla en `clasificacion-02`, que es lo que leen los pasos 3 y 5. |
| 3.1 | [`Map003_vectors`](03-post_classification/Map003_vectors) | `clasificacion-02` → `…/POSTPROCESSING/01-VECT-02` | Años y grilla. |
| 3.2 | [`Map004_mask`](03-post_classification/Map004_mask) | `clasificacion-02` + `01-VECT-02` → `…/POSTPROCESSING/02A-mask-02` | Años y grilla. **Map005 lee `02-mask-02`:** las dos rutas tienen que coincidir. |
| 3.3 | [`Map005_fill_gap`](03-post_classification/Map005_fill_gap) | `02-mask-02` → `…/POSTPROCESSING/03-gap-02` | `startYear` / `endYear` (1985–2025). |
| 4.1 | [`Paraguay_Monthly_Water_Export`](04-integration/Paraguay_Monthly_Water_Export) | `03-gap-02` → `COLLECTION-1/INTEGRATION/paraguay-col1-water-monthly-v1/` | `y_start` / `y_end`; `RUN_MODE = 'preview'` para revisar y `'export_year'` para exportar. |
| 4.2 | [`Paraguay_Annual_Water_Export`](04-integration/Paraguay_Annual_Water_Export) | `03-gap-02` → `COLLECTION-1/INTEGRATION/paraguay-col1-water-annual-v1` | `RUN_MODE = 'preview'` para revisar y `'export'` para exportar; `FREQ_MIN_MONTHS` = 6. |
| 5.1 | [`004_Stats_Subregiones_mes_col1`](05-statistics/004_Stats_Subregiones_mes_col1) | `clasificacion-02`, `02-mask-02` o `03-gap-02` → CSV en Drive (`DRIVE-EXPORT-STATS-AGUA`) | `years` e `inputProduct` (`'gap'` por defecto). |
| 6.1–6.2 | *(equipo Brasil)* | `INTEGRATION/…` → `projects/mapbiomas-public/assets/paraguay/water/collection1/` | Lo hace el equipo de MapBiomas Brasil. |

**Resultado esperado**
- **Mensual (4.1):** una imagen por mes, banda `water_monthly` (uint8). El valor del píxel es el mes de detección (1–12) donde hay agua; el resto queda enmascarado.
- **Anual (4.2):** una imagen con las bandas `classification_1985 … classification_2025`. El valor 1 indica agua en al menos 6 meses del año.

## 4. Estructura de la carpeta

```
collection_01/
├── README.md · README-ES.md     ← esta guía
├── SOURCES.md                   ← origen y SHA-256 de cada script · puntos abiertos
├── 01-preparation/              ← 1.1 a 1.3
├── 02-classification/           ← 2.1 y 2.2
├── 03-post_classification/      ← 3.1 a 3.3
├── 04-integration/              ← 4.1 y 4.2
├── 05-statistics/               ← 5.1
├── 06-publication/              ← 6.1 y 6.2 (equipo Brasil)
└── docs/diagrams/               ← diagramas (.drawio)
```

Para una colección nueva, copiá esta carpeta como `collection_02/` y actualizá `SOURCES.md`.

## 5. Créditos

- **Producción Colección 1 Paraguay:** equipo de Agua de MapBiomas Paraguay. Punto focal: Regino Acosta.
- **Base metodológica:** módulos de MapBiomas Agua de las redes RAISG y Cono Sur, adaptados a Paraguay.
- **Organización del repositorio y documentación:** Claudia Palacios.

Equipo completo y contactos en [`water_landsat_30m/README-ES.md`](../README-ES.md).
