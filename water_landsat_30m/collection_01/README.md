# MapBiomas Water Paraguay · Collection 1 (1985–2025)

**English** · [Español](README-ES.md)

Scripts and execution guide used to produce **Collection 1 of surface water in Paraguay**: monthly and annual maps from January 1985 to December 2025, from Landsat 5, 7, 8 and 9 (Collection 2, Level 2) at 30 m, processed in Google Earth Engine.

The method combines Spectral Mixture Analysis (SMA) with the SWSC fuzzy water-membership index, topography-conditioned thresholds (SLPPOST) and a shade mask, over 12 BigGrids covering the country. Monthly results are vectorized, refined with masks, completed with temporal gap filling and integrated into national products. The methodological basis is the MapBiomas Water Paraguay Collection 1 ATBD.

> Structure reviewed with the Water focal point on 16/12/2026. The origin and SHA-256 of each script are in [SOURCES.md](SOURCES.md).

---

## 1. Workflow

```mermaid
flowchart LR
    subgraph P1["01 · Preparation (GEE)"]
        A1["1.1 BigGrids"] --> A2["1.2 Shade mask"] --> A3["1.3 SLPPOST (SRTM)"]
    end
    subgraph P2["02 · Classification (GEE)"]
        B1["2.1 Map001<br/>Landsat · SMA · SWSC module"] -. "require()" .-> B2["2.2 Map002<br/>monthly classification<br/>per year and grid"]
        B2 --> B3["2.3 Review and<br/>consolidation<br/>clasificacion-02"]
    end
    subgraph P3["03 · Post-classification (GEE)"]
        C1["3.1 Map003<br/>vectorization"] --> C2["3.2 Map004<br/>masks"] --> C3["3.3 Map005<br/>gap filling"]
    end
    subgraph P4["04 · Integration"]
        D1["4.1 Monthly<br/>1 image per month<br/>value = month"]
        D2["4.2 Annual<br/>1 band per year<br/>water ≥ 6 months"]
    end
    subgraph P5["05 · Statistics (CSV)"]
        E1["5.1 Area by sub-region"] --> E2["5.2 Review by period and region"]
    end
    subgraph P6["06 · Publication (Brazil team)"]
        F1["6.1–6.2 Copy to mapbiomas-public<br/>and public permissions"]
    end
    A3 --> B2
    B3 --> C1
    C3 --> D1
    C3 --> D2
    D1 --> F1
    D2 --> F1
    C3 --> E1
```

Editable diagrams, with responsibilities and assets, are in [`docs/diagrams/`](docs/diagrams/).

## 2. Before you start

- A Google Earth Engine account with write access to `projects/mapbiomas-paraguay/assets/WATER` (below, `PY`) or to your own project.
- Scripts have no extension: paste the content of each file into a new script in the GEE Code Editor.
- **Map001 is a module.** Map002 and Map004 load it with `require()` from `users/atodopulmongis04/mapbiomas_agua_py_atp`. If you cannot access that repository, upload [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) to your own GEE repository and change the `require()` path in both scripts.
- If you export to another project, change the `projects/mapbiomas-paraguay/assets/WATER` prefix in every script.

## 3. Step by step

Run the steps in this order. Each step takes the output of the previous one.

| Step | Script | Input → output (`PY/…`) | What to set before running |
|---|---|---|---|
| 1.1 | [`001-create-bigGrids`](01-preparation/001-create-bigGrids) | national boundary → `AUXILIARY_DATA/VECTOR/biggrids-paraguay` | Nothing; run once per collection. |
| 1.2 | [`002-create-Shademask-v03`](01-preparation/002-create-Shademask-v03) | SRTM → `AUXILIARY_DATA/RASTER/shademask2_v3` | Nothing; check visually before exporting. |
| 1.3 | [`003-create-slppost-v03`](01-preparation/003-create-slppost-v03) | SRTM → `AUXILIARY_DATA/RASTER/slppost2_30_v3` | Nothing; check visually before exporting. |
| 2.1 | [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) | — (module) | Not run; see “Before you start”. |
| 2.2 | [`Map002_month_probability`](02-classification/Map002_month_probability) | Landsat + 1.1–1.3 → `COLLECTION-1/00-BETA/classification_test/` | `years`, grid, and `ExportAgua: true` (it ships as `false`). Test first with one grid and one year. |
| 2.3 | *(manual)* | `00-BETA/classification_test/` → `COLLECTION-1/01-RESULT/clasificacion-02` | Review the classification and place it in `clasificacion-02`, which steps 3 and 5 read. |
| 3.1 | [`Map003_vectors`](03-post_classification/Map003_vectors) | `clasificacion-02` → `…/POSTPROCESSING/01-VECT-02` | Years and grid. |
| 3.2 | [`Map004_mask`](03-post_classification/Map004_mask) | `clasificacion-02` + `01-VECT-02` → `…/POSTPROCESSING/02A-mask-02` | Years and grid. **Map005 reads `02-mask-02`:** both paths must match. |
| 3.3 | [`Map005_fill_gap`](03-post_classification/Map005_fill_gap) | `02-mask-02` → `…/POSTPROCESSING/03-gap-02` | `startYear` / `endYear` (1985–2025). |
| 4.1 | [`Paraguay_Monthly_Water_Export`](04-integration/Paraguay_Monthly_Water_Export) | `03-gap-02` → `COLLECTION-1/INTEGRATION/paraguay-col1-water-monthly-v1/` | `y_start` / `y_end`; `RUN_MODE = 'preview'` to check, `'export_year'` to export. |
| 4.2 | [`Paraguay_Annual_Water_Export`](04-integration/Paraguay_Annual_Water_Export) | `03-gap-02` → `COLLECTION-1/INTEGRATION/paraguay-col1-water-annual-v1` | `RUN_MODE = 'preview'` to check, `'export'` to export; `FREQ_MIN_MONTHS` = 6. |
| 5.1 | [`004_Stats_Subregiones_mes_col1`](05-statistics/004_Stats_Subregiones_mes_col1) | `clasificacion-02`, `02-mask-02` or `03-gap-02` → CSV in Drive (`DRIVE-EXPORT-STATS-AGUA`) | `years` and `inputProduct` (`'gap'` by default). |
| 6.1–6.2 | *(Brazil team)* | `INTEGRATION/…` → `projects/mapbiomas-public/assets/paraguay/water/collection1/` | Done by the MapBiomas Brazil team. |

**Expected result**
- **Monthly (4.1):** one image per month, band `water_monthly` (uint8). The pixel value is the month of detection (1–12) where there is water; everything else is masked.
- **Annual (4.2):** one image with bands `classification_1985 … classification_2025`. Value 1 means water in at least 6 months of the year.

## 4. Folder structure

```
collection_01/
├── README.md · README-ES.md     ← this guide
├── SOURCES.md                   ← origin and SHA-256 of each script · open points
├── 01-preparation/              ← 1.1 to 1.3
├── 02-classification/           ← 2.1 and 2.2
├── 03-post_classification/      ← 3.1 to 3.3
├── 04-integration/              ← 4.1 and 4.2
├── 05-statistics/               ← 5.1
├── 06-publication/              ← 6.1 and 6.2 (Brazil team)
└── docs/diagrams/               ← diagrams (.drawio)
```

For a new collection, copy this folder as `collection_02/` and update `SOURCES.md`.

## 5. Credits

- **Paraguay Collection 1 production:** MapBiomas Paraguay Water team. Focal point: Regino Acosta.
- **Methodological basis:** MapBiomas Water modules of the RAISG and Cono Sur networks, adapted to Paraguay.
- **Repository organization and documentation:** Claudia Palacios.

Full team and contacts in [`water_landsat_30m/README.md`](../README.md).
