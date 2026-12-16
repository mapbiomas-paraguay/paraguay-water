# MapBiomas Water Paraguay · Collection 1 (1985–2025)

**English** · [Español](README-ES.md)

Scripts and execution guide used to produce **Collection 1 of surface water in Paraguay**: monthly and annual maps from January 1985 to December 2025, from Landsat 5, 7, 8 and 9 (Collection 2, Level 2) at 30 m, processed in Google Earth Engine.

The method combines Spectral Mixture Analysis (SMA) with the SWSC fuzzy water-membership index, topography-conditioned thresholds (SLPPOST) and a shade mask, over 12 BigGrids covering the country. Monthly results are vectorized, refined with masks, completed with temporal gap filling and integrated into national products. The methodological basis is the MapBiomas Water Paraguay Collection 1 ATBD.

> **Important:** the organization of this folder was reviewed with the Water focal point on 16/12/2026. Steps 1 to 3 use the cleaned (`Publi_`) versions from the GEE publication repository, unchanged; integration (step 4) uses the final export scripts and statistics (step 5) the cleaned version. The traceability of each file (step, source, SHA-256) and the open points are in [SOURCES.md](SOURCES.md).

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

## 2. Step by step

| Step | Script | What it does | What to check |
|---|---|---|---|
| 1.1 | [`001-create-bigGrids`](01-preparation/001-create-bigGrids) | Creates the processing grid (BigGrids) to run by spatial units. | Boundary geometry, source grid, output names and export. |
| 1.2 | [`002-create-Shademask-v03`](01-preparation/002-create-Shademask-v03) | Builds the topographic shade mask. | DEM and inputs, geometry, resolution, export path. Validate visually. |
| 1.3 | [`003-create-slppost-v03`](01-preparation/003-create-slppost-v03) | Computes SLPPOST (valley–ridge position) from SRTM, an auxiliary classification variable. | DEM, boundary, scale, band name, output asset. |
| 2.1 | [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) | Function library: Landsat collections, harmonization, masking, SMA fractions, SWSC and temporal functions. **Not run on its own:** Map002 imports it. | Sensors, period 1985–2025, temporal margin, `CLOUD_COVER`, SMA/SWSC parameters. |
| 2.2 | [`Map002_month_probability`](02-classification/Map002_month_probability) | Runs per year and grid and computes the monthly classification. | Years, BigGrid/chart, `version` (3), shademask and SLPPOST paths, SWSC thresholds (0.67 / 0.4), `ExportAgua` (ships as `false`), destination. **Test with one grid and one year first.** |
| 2.3 | *(review)* | Classification review and consolidation into `clasificacion-02`. | See open point 1 in [SOURCES.md](SOURCES.md). |
| 3.1 | [`Map003_vectors`](03-post_classification/Map003_vectors) | Vectorizes water objects per year and spatial unit. | Input classification (`clasificacion-02`), years, grid/sub-grid, `01-VECT-02` folder. |
| 3.2 | [`Map004_mask`](03-post_classification/Map004_mask) | Builds and applies masks and refinement rules. | Input classification, vectors, auxiliary mask, boundaries, years, output folder (`02A-mask-02` vs `02-mask-02`). |
| 3.3 | [`Map005_fill_gap`](03-post_classification/Map005_fill_gap) | Fills temporal gaps using 5-year windows. | Years, input mask (`02-mask-02`), temporal parameters, `03-gap-02` output. |
| 4.1 | [`Paraguay_Monthly_Water_Export.js`](04-integration/Paraguay_Monthly_Water_Export.js) | Merges the 42 final tiles into a national mosaic per year and month and exports one 1-band image (`water_monthly`, uint8) per month to `INTEGRATION/paraguay-col1-water-monthly-v1/`. The pixel value is the month of detection (January = 1 … December = 12). | `y_start` / `y_end`, `RUN_MODE` (`preview` or `export_year`), preview month, national boundary, `03-gap-02` input asset. |
| 4.2 | [`Paraguay_Annual_Water_Export.js`](04-integration/Paraguay_Annual_Water_Export.js) | Converts the monthly classifications into the annual product: one multiband image `classification_1985 … classification_2025`, value 1 = water in that year. A pixel is annual water if it had water in at least 6 months (`FREQ_MIN_MONTHS`). | `y_start` / `y_end`, `RUN_MODE` (`preview` or `export`), preview years, `FREQ_MIN_MONTHS`, metadata (`v1`, collection 1). |
| 5.1 | [`004_Stats_Subregiones_mes_col1`](05-statistics/004_Stats_Subregiones_mes_col1) | Monthly surface statistics per sub-region (CSV to Drive), over `clasificacion-02`, `02-mask-02` or `03-gap-02`. | Product, period, sub-regions, confirmed regions raster, folder. |
| 5.2 | *(review)* | Review of areas by period and region. | Statistics are a control; they do not replace thematic validation. |
| 6.1–6.2 | *(Brazil team)* | Copies products to `mapbiomas-public` and enables public read access. | Collection, final path, projection, scale, data type, bands, permissions. |

> GeoTIFF files and download links are produced by the Brazil team.

## 3. Folder structure

```
collection_01/
├── README.md · README-ES.md     ← this guide
├── SOURCES.md                   ← step → file → source → SHA-256 · open points
├── 01-preparation/              ← steps 1.1 to 1.3 (BigGrids, shade, SLPPOST)
├── 02-classification/           ← steps 2.1 and 2.2 (Map001 and Map002)
├── 03-post_classification/      ← steps 3.1 to 3.3 (Map003, Map004, Map005)
├── 04-integration/              ← steps 4.1 and 4.2 (monthly and annual export)
├── 05-statistics/               ← step 5.1
├── 06-publication/              ← steps 6.1 and 6.2 (Brazil team)
└── docs/diagrams/               ← diagrams: workflow, assets, repo map, publication and roles (.drawio)
```

## 4. How to reuse this workflow

1. Request read access to the Water GEE repositories and write access to `projects/mapbiomas-paraguay/assets/WATER`.
2. Paste the file from this folder into a new GEE script, or open it in the GEE repository listed in [SOURCES.md](SOURCES.md).
3. Follow the table in section 2 in order. Run Map002 first with one pilot grid and year, and the integration scripts first in `preview` mode.
4. Map002 and Map004 load the Map001 module with `require()` from the team's GEE repository; check that the path exists in your environment.
5. For a new collection, copy this folder as `collection_02/` and regenerate `SOURCES.md`.

## 5. Credits

- **Paraguay Collection 1 production:** MapBiomas Paraguay Water team. Focal point: Regino Acosta.
- **Methodological basis:** MapBiomas Water modules of the RAISG and Cono Sur networks, adapted to Paraguay (see the `require()` calls in [SOURCES.md](SOURCES.md)).
- **Repository organization and documentation:** Claudia Palacios.

Full team and contacts in [`water_landsat_30m/README.md`](../README.md).
