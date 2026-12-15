# MapBiomas Agua Paraguay · Landsat 30 m

[English](README.md) · **Español**

Mapeo mensual y anual de agua superficial de Paraguay con imágenes Landsat (30 m), producido dentro de la red **MapBiomas Agua**. Metodología descrita en el ATBD de MapBiomas Agua Paraguay, Colección 1 .

## Colecciones

| Colección | Carpeta | Estado | Contenido |
|---|---|---|---|
| Colección 1 (1985–2025) | [`collection_01/`](collection_01/) | Scripts de producción documentados | Flujo en 6 fases (preparación → publicación), 12 scripts GEE de producción, 9 versiones adaptadas como referencia, trazabilidad en [`SOURCES.md`](collection_01/SOURCES.md), guía operativa y diagramas editables. |

```mermaid
flowchart LR
    P1["01 Preparación"] --> P2["02 Clasificación<br/>(SMA · SWSC)"] --> P3["03 Postclasificación<br/>(vectores · máscaras · gap filling)"] --> P4["04 Integración<br/>(mensual · anual)"] --> P6["06 Publicación<br/>(equipo Brasil)"]
    P3 --> P5["05 Estadísticas"]
```

## Equipo

**Equipo de Agua de MapBiomas Paraguay**:

| Nombre | Rol | Institución | Correo |
|---|---|---|---|
| Regino Acosta | Punto focal de Agua | A Todo Pulmón | <reginoa579@gmail.com> |
| Juan Lovera | Equipo de Agua | A Todo Pulmón | <juan@atodopulmon.org> |
| Sofía Alonzo | Equipo de Agua | A Todo Pulmón | <sofia@atodopulmon.org> |
| Viviana Ruiz Diaz | Equipo de Agua | A Todo Pulmón | <viviana@atodopulmon.org> |

**Coordinación de MapBiomas Paraguay:** Edder Ortiz (coordinador técnico, Guyra Paraguay, <edder.ortiz@guyra.org.py>) · Fernando Palacios (coordinador general, WWF Paraguay, <fpalacios@wwf.org.py>).

## Contacto

- Metodología y scripts de Agua: Regino Acosta, punto focal de Agua · <reginoa579@gmail.com>
- Este repositorio (estructura, documentación, consultas): Claudia Palacios, gestión de repositorios y documentación técnica, MapBiomas Paraguay · <cpalacios01@gmail.com>
- Publicación en el repositorio de la Red MapBiomas: Camilo Benítez, punto focal ante la Red, Guyra Paraguay · <camilo.benitez@guyra.org.py>
