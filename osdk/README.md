<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mizuho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mizuho-v1`
- **Display Name**: Mizuho Water & Sanitation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mizuhoWaterSanitationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mizuhoWaterSanitationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WaterSupplySource` (PK: `entityId`) — A registered water source (well, spring, river intake, or municipal connection) serving the Mizuho community water network.
- `WaterQualityAttestation` (PK: `entityId`) — A formal attestation record documenting water quality parameters for a given source or distribution point.
- `WaterContaminationIncident` (PK: `entityId`) — A tracked incident record for detected or reported water contamination events requiring remediation.
- `ChlorinationProcess` (PK: `entityId`) — A record of chlorination treatment applied to a water supply source or distribution segment.
- `WastewaterDischargeAttestation` (PK: `entityId`) — A formal attestation documenting compliance of wastewater discharge parameters.
- `MizuhoReview` (PK: `entityId`) — A governance review record for validating ontology artifacts and operational decisions within the Mizuho substrate.
