# MapBiomas Water Paraguay · Collection 1 (1985–2025)

**English** · [Español](README-ES.md)

Scripts and execution guide used to produce **Collection 1 of surface water in Paraguay**: monthly and annual maps from January 1985 to December 2025, from Landsat 5, 7, 8 and 9 (Collection 2, Level 2) at 30 m, processed in Google Earth Engine.

The method combines Spectral Mixture Analysis (SMA) with the SWSC fuzzy water-membership index, topography-conditioned thresholds (SLPPOST) and a shade mask, over 12 BigGrids covering the country. Monthly results are vectorized, refined with masks, completed with temporal gap filling and integrated into national products. The methodological basis is the MapBiomas Water Paraguay Collection 1 ATBD.

> **Important:** the scripts in this folder are exact copies of the GEE publication repository. They keep their names, including `(copy)`. The traceability of each file (step, source path, snapshot and SHA-256) and the open points are in [SOURCES.md](SOURCES.md).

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
        D1["4.1 Monthly<br/>492 images"] --> D3["4.3 Visualization"]
        D2["4.2 Annual<br/>41 bands"] --> D3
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
    D3 --> F1
    C3 --> E1
```

Editable diagrams, with responsibilities and assets, are in [`docs/diagrams/`](docs/diagrams/).

## 2. Step by step

| Step | Script | What it does | What to check |
|---|---|---|---|
| 1.1 | [`001-create-bigGrids (copy)`](<01-preparation/001-create-bigGrids (copy)>) | Creates the processing grid (BigGrids) to run by spatial units. | Boundary geometry, source grid, output names and export. |
| 1.2 | [`002-create-Shademask-v03 (copy)`](<01-preparation/002-create-Shademask-v03 (copy)>) | Builds the topographic shade mask. | DEM and inputs, geometry, resolution, export path. Validate visually. |
| 1.3 | [`002-create-slppost-v03 (copy)`](<01-preparation/002-create-slppost-v03 (copy)>) | Computes SLPPOST (valley–ridge position) from SRTM, an auxiliary classification variable. | DEM, boundary, scale, band name, output asset. |
| 2.1 | [`Map001_module_month_water_py_vRA (copy)`](<02-classification/Map001_module_month_water_py_vRA (copy)>) | Function library: Landsat collections, harmonization, masking, SMA fractions, SWSC and temporal functions. **Not run on its own:** Map002 imports it. | Sensors, period 1985–2025, temporal margin, `CLOUD_COVER`, SMA/SWSC parameters. |
| 2.2 | [`Map002_month_probabilty_v01_py_vRA (copy)`](<02-classification/Map002_month_probabilty_v01_py_vRA (copy)>) | Runs per year and grid and computes the monthly classification. | Years, BigGrid/chart, version, shademask and SLPPOST paths, SWSC thresholds (0.67 / 0.4), `ExportAgua`, destination. **Test with one grid and one year first.** |
| 2.3 | *(review)* | Classification review and consolidation into `clasificacion-02`. | See open point 1 in [SOURCES.md](SOURCES.md). |
| 3.1 | [`Map003_vectors (copy)`](<03-post_classification/Map003_vectors (copy)>) | Vectorizes water objects per year and spatial unit. | Input classification, years, grid/sub-grid, `01-VECT-02` folder. |
| 3.2 | [`Map004_mask (copy)`](<03-post_classification/Map004_mask (copy)>) | Builds and applies masks and refinement rules. | Input classification, auxiliary mask, boundaries, years, output folder (`02A-mask-02` vs `02-mask-02`). |
| 3.3 | [`Map005_gap_v3 (copy)`](<03-post_classification/Map005_gap_v3 (copy)>) | Fills temporal gaps using 5-year windows. | Years, input collections, masks, temporal parameters, `03-gap-02` output. |
| 4.1 | [`EXPORT_ASSET_Integracion_Mensual_v2 (copy)`](<04-integration/EXPORT_ASSET_Integracion_Mensual_v2 (copy)>) | Builds the national monthly product (ImageCollection of 492 images encoded by year and month). | Year/month, input asset, source band, class encoding, national boundary, output path. |
| 4.2 | [`EXPORT_ASSET_Integracion_Anual_v2 (copy)`](<04-integration/EXPORT_ASSET_Integracion_Anual_v2 (copy)>) | Builds the national annual product (one image, 41 bands, one per year). | Years, input collection, `classification_1985…2025` bands, encoding, destination. |
| 4.3 | [`Map002_visualizer_py_04_1985_2025 (copy)`](<04-integration/Map002_visualizer_py_04_1985_2025 (copy)>) | Displays products and reference layers to review the series. | Year/month, product and paths of the version under review. |
| 5.1 | [`004_Stats_Subregiones_mes_col1 (copy)`](<05-statistics/004_Stats_Subregiones_mes_col1 (copy)>) | Monthly surface statistics per sub-region (CSV to Drive). | Product, period, sub-regions, confirmed regions raster, folder. |
| 5.2 | *(review)* | Review of areas by period and region. | Statistics are a control; they do not replace thematic validation. |
| 6.1–6.2 | *(Brazil team)* | Copies products to `mapbiomas-public` and enables public read access. | Collection, final path, projection, scale, data type, bands, permissions. |

> GeoTIFF files and download links are produced by the Brazil team.

## 3. Folder structure

```
collection_01/
├── README.md · README-ES.md     ← this guide
├── SOURCES.md                   ← step → file → GEE origin → SHA-256 · open points
├── 01-preparation/              ← steps 1.1 to 1.3 (Prod_/Tools)
├── 02-classification/           ← steps 2.1 and 2.2 (Map001 and Map002)
├── 03-post_classification/      ← steps 3.1 to 3.3 (Map003, Map004, Map005)
├── 04-integration/              ← steps 4.1 to 4.3 (monthly, annual and visualizer)
├── 05-statistics/               ← step 5.1
├── 06-publication/              ← steps 6.1 and 6.2 (Brazil team)
├── publi_adapted/               ← adapted Publi_ versions, as technical reference
└── docs/
    ├── Guia_operativa_…pdf      ← full operational guide (assets, parameters, discrepancies)
    └── diagrams/                ← editable diagrams (.drawio)
```

## 4. How to reuse this workflow

1. Request read access to the Water GEE repositories and write access to `projects/mapbiomas-paraguay/assets/WATER`.
2. Open each script from its snapshot in [SOURCES.md](SOURCES.md) or paste the file from this folder into a new GEE script.
3. Follow the table in section 3 in order. Run Map002 first with one pilot grid and year.
4. Use the production scripts in folders `01-` to `05-`. The versions in `publi_adapted/` are better commented and useful for maintenance, but they do not prove what was run to produce the assets.
5. For a new collection, copy this folder as `collection_02/` and regenerate `SOURCES.md`.

## 5. Credits

- **Paraguay Collection 1 production:** MapBiomas Paraguay Water team. Focal point: Regino Acosta.
- **Methodological basis:** MapBiomas Water modules of the RAISG and Cono Sur networks, adapted to Paraguay (see the `require()` calls in [SOURCES.md](SOURCES.md)).
- **Repository organization and documentation:** Claudia Palacios.

Full team and contacts in [`water_landsat_30m/README.md`](../README.md).
