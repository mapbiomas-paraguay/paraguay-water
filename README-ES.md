# paraguay-water

[English](README.md) · **Español**

Scripts y documentación oficiales de **MapBiomas Agua Paraguay**: mapeo mensual y anual de agua superficial de Paraguay con imágenes Landsat, producido dentro de la red MapBiomas Agua.

## Mapa del repositorio

```
paraguay-water/
├── README.md · README-ES.md
└── water_landsat_30m/                ← mapeo de agua superficial Landsat 30 m
    ├── README.md · README-ES.md      ← colecciones, equipo y contactos
    └── collection_01/                ← Colección 1 (1985–2025)
        ├── README.md · README-ES.md  ← guía de ejecución paso a paso
        ├── SOURCES.md                ← pasos, archivos, origen en GEE
        ├── 01-preparation/ … 06-publication/
        ├── publi_adapted/            ← versiones adaptadas (referencia)
        └── docs/                     ← guía operativa (PDF) y diagramas: flujo, assets, mapa del repo, publicación y roles (.drawio)
```

Empezá por acá: **[Guía de ejecución de la Colección 1](water_landsat_30m/collection_01/README-ES.md)**.

## Convenciones

- Una carpeta por sensor y resolución (`water_landsat_30m/`) y una por colección (`collection_NN/`); las carpetas de pasos empiezan con `01-`, `02-`…
- `README.md` (inglés) y `README-ES.md` (español) en la raíz y en cada colección.
- Los scripts de Google Earth Engine conservan el nombre que tienen en el Code Editor (sin extensión). Su origen queda en `SOURCES.md`.
- Sin credenciales, claves de cuentas de servicio ni datos pesados: los assets se referencian por su ruta en GEE.
- Un release por entrega (ej. `water-c1-v1`).

## Equipo

**Equipo de Agua de MapBiomas Paraguay**:

| Nombre | Rol | Institución | Correo |
|---|---|---|---|
| Regino Acosta| Punto focal de Agua | A Todo Pulmón | <reginoa579@gmail.com> |
| Juan Lovera | Equipo de Agua | A Todo Pulmón | <juan@atodopulmon.org> |
| Sofía Alonzo | Equipo de Agua | A Todo Pulmón | <sofia@atodopulmon.org> |
| Viviana Ruiz Diaz | Equipo de Agua | A Todo Pulmón | <viviana@atodopulmon.org> |

**Coordinación de MapBiomas Paraguay:** Edder Ortiz (coordinador técnico, Guyra Paraguay, <edder.ortiz@guyra.org.py>) · Fernando Palacios (coordinador general, WWF Paraguay, <fpalacios@wwf.org.py>).

## Contacto

- Metodología y scripts de Agua: Regino Acosta, punto focal de Agua · <reginoa579@gmail.com>
- Este repositorio (estructura, documentación, consultas): Claudia Palacios, gestión de repositorios y documentación técnica, MapBiomas Paraguay · <cpalacios01@gmail.com>

Más sobre MapBiomas Paraguay: <https://paraguay.mapbiomas.org>
