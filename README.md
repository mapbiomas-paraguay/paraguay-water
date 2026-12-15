# paraguay-water

**English** · [Español](README-ES.md)

Official scripts and documentation of **MapBiomas Water Paraguay**: monthly and annual surface-water mapping of Paraguay with Landsat imagery, produced within the MapBiomas Water network.

## Repository map

```
paraguay-water/
├── README.md · README-ES.md
└── water_landsat_30m/                ← Landsat 30 m surface-water mapping
    ├── README.md · README-ES.md      ← collections, team and contacts
    └── collection_01/                ← Collection 1 (1985–2025)
        ├── README.md · README-ES.md  ← step-by-step execution guide
        ├── SOURCES.md                ← steps, files, GEE origin
        ├── 01-preparation/ … 06-publication/
        ├── publi_adapted/            ← adapted versions (reference)
        └── docs/                     ← operational guide (PDF) and diagrams: workflow, assets, repo map, publication and roles (.drawio)
```

Start here: **[Collection 1 execution guide](water_landsat_30m/collection_01/README.md)**.

## Conventions

- One folder per sensor and resolution (`water_landsat_30m/`) and one per collection (`collection_NN/`); step folders start with `01-`, `02-`…
- `README.md` (English) and `README-ES.md` (Spanish) at the root and in each collection.
- Google Earth Engine scripts keep the name they have in the GEE Code Editor (no extension). Their source is recorded in `SOURCES.md`.
- No credentials, service-account keys or heavy data in the repository: assets are referenced by their GEE path.
- One release per delivery (e.g. `water-c1-v1`).

## Team

**MapBiomas Paraguay Water team**:

| Name | Role | Institution | Email |
|---|---|---|---|
| Regino Acosta| Water focal point | A Todo Pulmón | <reginoa579@gmail.com> |
| Juan Lovera | Water team | A Todo Pulmón | <juan@atodopulmon.org> |
| Sofía Alonzo | Water team | A Todo Pulmón | <sofia@atodopulmon.org> |
| Viviana Ruiz Diaz | Water team | A Todo Pulmón | <viviana@atodopulmon.org> |

**MapBiomas Paraguay coordination:** Edder Ortiz (technical coordinator, Guyra Paraguay, <edder.ortiz@guyra.org.py>) · Fernando Palacios (general coordinator, WWF Paraguay, <fpalacios@wwf.org.py>).

## Contact

- Water methodology and scripts: Regino Acosta, Water focal point · <reginoa579@gmail.com>
- This repository (structure, documentation, issues): Claudia Palacios, repository management and technical documentation, MapBiomas Paraguay · <cpalacios01@gmail.com>

More about MapBiomas Paraguay: <https://paraguay.mapbiomas.org>
