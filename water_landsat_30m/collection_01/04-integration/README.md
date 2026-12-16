# 04 · Integration / Integración

Both scripts read the gap-filled result `03-gap-02`, combine the 42 final tiles into a national mosaic clipped to `geometria_limite_py`, and have a **preview** mode to check the data before exporting. / Ambos leen `03-gap-02`, combinan las 42 hojas finales en un mosaico nacional recortado a `geometria_limite_py` y tienen un modo **preview** para revisar antes de exportar.

| Step / Paso | File / Archivo | Format / Formato | Product / Producto |
|---|---|---|---|
| 4.1 · 6.1 | `Paraguay_Monthly_Water_Export.js` | **B** · 1 image per month, 1 band `water_monthly` (uint8) / 1 imagen por mes | Pixel value = month of detection (1–12) where water is present (classes 1–3); rest masked → `INTEGRATION/paraguay-col1-water-monthly-v1/` / Valor del píxel = mes de detección donde hay agua |
| 4.2 · 6.2 | `Paraguay_Annual_Water_Export.js` | **A** · 1 multiband image, bands `classification_{year}` 1985–2025 / 1 imagen multibanda | Value 1 = water present in ≥ `FREQ_MIN_MONTHS` (6) months of the year → `INTEGRATION/paraguay-col1-water-annual-v1` / Valor 1 = agua en ≥ 6 meses del año |

**How to run / Cómo ejecutar**

| Script | `RUN_MODE` | Other parameters / Otros parámetros |
|---|---|---|
| Monthly / Mensual | `'preview'` or / o `'export_year'` (default / por defecto) | `y_start`, `y_end`, `PREVIEW_YEAR`, `PREVIEW_MONTH` |
| Annual / Anual | `'preview'` (default / por defecto) or / o `'export'` | `y_start` = 1985, `y_end` = 2025, `PREVIEW_YEARS`, `FREQ_MIN_MONTHS` = 6 |

> The header of the monthly script still mentions a Bolivia destination path and a year split among operators (GIS04, GIS07, FERNANDO, EDDER, REGINO). The active destination is the Paraguay `EXPORT_ROOT`. / El encabezado del script mensual aún menciona una ruta de Bolivia y un reparto de años; el destino activo es el `EXPORT_ROOT` de Paraguay.

Final export scripts from the review with the Water focal point (16/12/2026). They replace `Publi_/PostProssesing/EXPORT_ASSET_Integracion_*_v2`. / Scripts finales de la revisión con el punto focal de Agua (16/12/2026).
