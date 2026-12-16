# MapBiomas Agua Paraguay · Colección 1 (1985–2025)

[English](README.md) · **Español**

Scripts y guía de ejecución usados para producir la **Colección 1 de agua superficial de Paraguay**: mapas mensuales y anuales de enero de 1985 a diciembre de 2025, con imágenes Landsat 5, 7, 8 y 9 (Collection 2, nivel 2) a 30 m, procesados en Google Earth Engine.

El método combina un análisis espectral de mezcla (SMA) con el índice de pertenencia difusa al agua SWSC, umbrales condicionados por la topografía (SLPPOST) y una máscara de sombras, sobre 12 BigGrids que cubren el país. Los resultados mensuales se vectorizan, se refinan con máscaras, se completan con relleno temporal (*gap filling*) y se integran en productos nacionales. El fundamento metodológico está en el ATBD de MapBiomas Agua Paraguay, Colección 1.

> **Importante:** la organización de esta carpeta se revisó con el punto focal de Agua el 16/12/2026. Los pasos 1 a 3 usan las versiones depuradas (`Publi_`) del repositorio GEE de publicación, sin modificar; la integración (paso 4) usa los scripts finales de exportación y la estadística (paso 5) la versión depurada. La trazabilidad de cada archivo (paso, origen, SHA-256) y los puntos abiertos están en [SOURCES.md](SOURCES.md).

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

## 2. Paso a paso

| Paso | Script | Qué hace | Qué hay que verificar |
|---|---|---|---|
| 1.1 | [`001-create-bigGrids`](01-preparation/001-create-bigGrids) | Crea la cuadrícula de procesamiento (BigGrids) para ejecutar por unidades espaciales. | Geometría límite, grilla de origen, nombres de salida y exportación. |
| 1.2 | [`002-create-Shademask-v03`](01-preparation/002-create-Shademask-v03) | Genera la máscara de sombras topográficas. | DEM e insumos, geometría, resolución y ruta de exportación. Validar visualmente. |
| 1.3 | [`003-create-slppost-v03`](01-preparation/003-create-slppost-v03) | Calcula SLPPOST (posición valle–cresta) desde SRTM, variable auxiliar de la clasificación. | DEM, límite, escala, nombre de banda y asset de salida. |
| 2.1 | [`Map001_module_month_water_py`](02-classification/Map001_module_month_water_py) | Biblioteca de funciones: colecciones Landsat, armonización, máscaras, fracciones SMA, SWSC y funciones temporales. **No se ejecuta sola:** la importa Map002. | Sensores, período 1985–2025, margen temporal, `CLOUD_COVER`, parámetros SMA/SWSC. |
| 2.2 | [`Map002_month_probability`](02-classification/Map002_month_probability) | Procesa por año y grilla y calcula la clasificación mensual. | Años, BigGrid/carta, `version` (3), rutas de shademask y SLPPOST, umbrales SWSC (0,67 / 0,4), `ExportAgua` (viene en `false`), destino. **Probar primero con una grilla y un año.** |
| 2.3 | *(revisión)* | Revisión de la clasificación y consolidación en `clasificacion-02`. | Ver punto abierto 1 en [SOURCES.md](SOURCES.md). |
| 3.1 | [`Map003_vectors`](03-post_classification/Map003_vectors) | Vectoriza los objetos de agua por año y unidad espacial. | Clasificación de entrada (`clasificacion-02`), años, grilla/subgrilla, carpeta `01-VECT-02`. |
| 3.2 | [`Map004_mask`](03-post_classification/Map004_mask) | Genera y aplica máscaras y reglas de refinamiento. | Clasificación de entrada, vectores, máscara auxiliar, límites, años, carpeta de salida (`02A-mask-02` frente a `02-mask-02`). |
| 3.3 | [`Map005_fill_gap`](03-post_classification/Map005_fill_gap) | Rellena vacíos temporales con ventanas de 5 años. | Años, máscara de entrada (`02-mask-02`), parámetros temporales, salida `03-gap-02`. |
| 4.1 | [`Paraguay_Monthly_Water_Export.js`](04-integration/Paraguay_Monthly_Water_Export.js) | Une las 42 grillas finales en un mosaico nacional por año y mes y exporta una imagen de 1 banda (`water_monthly`, uint8) por mes a `INTEGRATION/paraguay-col1-water-monthly-v1/`. El valor del píxel es el mes de detección (enero = 1 … diciembre = 12). | `y_start` / `y_end`, `RUN_MODE` (`preview` o `export_year`), mes de vista previa, límite nacional, asset de entrada `03-gap-02`. |
| 4.2 | [`Paraguay_Annual_Water_Export.js`](04-integration/Paraguay_Annual_Water_Export.js) | Convierte las clasificaciones mensuales en el producto anual: una imagen multibanda `classification_1985 … classification_2025`, valor 1 = agua en el año. Un píxel es agua anual si tuvo agua en al menos 6 meses (`FREQ_MIN_MONTHS`). | `y_start` / `y_end`, `RUN_MODE` (`preview` o `export`), años de vista previa, `FREQ_MIN_MONTHS`, metadatos (`v1`, colección 1). |
| 5.1 | [`004_Stats_Subregiones_mes_col1`](05-statistics/004_Stats_Subregiones_mes_col1) | Estadísticas mensuales de superficie por subregión (CSV a Drive), sobre `clasificacion-02`, `02-mask-02` o `03-gap-02`. | Producto, período, subregiones, raster de regiones confirmado, carpeta. |
| 5.2 | *(revisión)* | Revisión de superficies por período y región. | Las estadísticas son control; no reemplazan la validación temática. |
| 6.1–6.2 | *(equipo Brasil)* | Copia los productos a `mapbiomas-public` y habilita la lectura pública. | Colección, ruta final, proyección, escala, tipo de dato, bandas y permisos. |

> Los GeoTIFF y enlaces de descarga los genera el equipo de Brasil.

## 3. Estructura de la carpeta

```
collection_01/
├── README.md · README-ES.md     ← esta guía
├── SOURCES.md                   ← paso → archivo → origen → SHA-256 · puntos abiertos
├── 01-preparation/              ← pasos 1.1 a 1.3 (BigGrids, sombras, SLPPOST)
├── 02-classification/           ← pasos 2.1 y 2.2 (Map001 y Map002)
├── 03-post_classification/      ← pasos 3.1 a 3.3 (Map003, Map004, Map005)
├── 04-integration/              ← pasos 4.1 y 4.2 (exportación mensual y anual)
├── 05-statistics/               ← paso 5.1
├── 06-publication/              ← pasos 6.1 y 6.2 (equipo Brasil)
└── docs/diagrams/               ← diagramas: flujo, assets, mapa del repo, publicación y roles (.drawio)
```

## 4. Cómo reutilizar este flujo

1. Pedí acceso de lectura a los repositorios GEE de Agua y de escritura a `projects/mapbiomas-paraguay/assets/WATER`.
2. Copiá el archivo de esta carpeta en un script nuevo de GEE, o abrilo en el repositorio GEE indicado en [SOURCES.md](SOURCES.md).
3. Seguí la tabla del punto 2 en orden. Ejecutá Map002 primero con una grilla y un año piloto, y los scripts de integración primero en modo `preview`.
4. Map002 y Map004 cargan el módulo Map001 con `require()` desde el repositorio GEE del equipo; verificá que esa ruta exista en tu entorno.
5. Para una colección nueva, copiá esta carpeta como `collection_02/` y regenerá `SOURCES.md`.

## 5. Créditos

- **Producción Colección 1 Paraguay:** equipo de Agua de MapBiomas Paraguay. Punto focal: Regino Acosta.
- **Base metodológica:** módulos de MapBiomas Agua de las redes RAISG y Cono Sur, adaptados a Paraguay (ver los `require()` en [SOURCES.md](SOURCES.md)).
- **Organización del repositorio y documentación:** Claudia Palacios.

Equipo completo y contactos en [`water_landsat_30m/README-ES.md`](../README-ES.md).
