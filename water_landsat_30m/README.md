# MapBiomas Water Paraguay · Landsat 30 m

**English** · [Español](README-ES.md)

Monthly and annual surface-water mapping of Paraguay with Landsat imagery (30 m), produced within the **MapBiomas Water** network. Methodology described in the ATBD of MapBiomas Water Paraguay, Collection 1.

## Collections

| Collection | Folder | Status | Contents |
|---|---|---|---|
| Collection 1 (1985–2025) | [`collection_01/`](collection_01/) | Final scripts documented (reviewed 16/12/2026) | Workflow in 6 phases (preparation → publication), 11 GEE scripts (9 from `Publi_` and 2 final export scripts), traceability in [`SOURCES.md`](collection_01/SOURCES.md) and diagrams of the workflow, assets, repository map, publication and roles. |

```mermaid
flowchart LR
    P1["01 Preparation"] --> P2["02 Classification<br/>(SMA · SWSC)"] --> P3["03 Post-classification<br/>(vectors · masks · gap filling)"] --> P4["04 Integration<br/>(monthly · annual)"] --> P6["06 Publication<br/>(Brazil team)"]
    P3 --> P5["05 Statistics"]
```

## Team

**MapBiomas Paraguay Water team**:

| Name | Role | Institution | Email |
|---|---|---|---|
| Regino Acosta | Water focal point | A Todo Pulmón | <reginoa579@gmail.com> |
| Juan Lovera | Water team | A Todo Pulmón | <juan@atodopulmon.org> |
| Sofía Alonzo | Water team | A Todo Pulmón | <sofia@atodopulmon.org> |
| Viviana Ruiz Diaz | Water team | A Todo Pulmón | <viviana@atodopulmon.org> |

**MapBiomas Paraguay coordination:** Edder Ortiz (technical coordinator, Guyra Paraguay, <edder.ortiz@guyra.org.py>) · Fernando Palacios (general coordinator, WWF Paraguay, <fpalacios@wwf.org.py>).

## Contact

- Water methodology and scripts: Regino Acosta, Water focal point · <reginoa579@gmail.com>
- This repository (structure, documentation, issues): Claudia Palacios, repository management and technical documentation, MapBiomas Paraguay · <cpalacios01@gmail.com>
