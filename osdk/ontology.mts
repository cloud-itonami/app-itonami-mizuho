import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWaterSupplySource = defineObject({
  apiName: "WaterSupplySource",
  displayName: "Water Supply Source",
  pluralDisplayName: "Water Supply Sources",
  description: "A registered water source (well, spring, river intake, or municipal connection) serving the Mizuho community water network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceId: str(),
    sourceType: str(),
    capacityLitersPerDay: dbl(),
    isOperational: bool(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterQualityAttestation = defineObject({
  apiName: "WaterQualityAttestation",
  displayName: "Water Quality Attestation",
  pluralDisplayName: "Water Quality Attestations",
  description: "A formal attestation record documenting water quality parameters for a given source or distribution point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    phLevel: dbl(),
    turbidityNtu: dbl(),
    residualChlorineMgL: dbl(),
    isCompliant: bool(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterContaminationIncident = defineObject({
  apiName: "WaterContaminationIncident",
  displayName: "Water Contamination Incident",
  pluralDisplayName: "Water Contamination Incidents",
  description: "A tracked incident record for detected or reported water contamination events requiring remediation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentId: str(),
    severityLevel: str(),
    affectedPopulationCount: int(),
    isResolved: bool(),
    reportedTimestamp: ts(),
    resolvedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChlorinationProcess = defineObject({
  apiName: "ChlorinationProcess",
  displayName: "Chlorination Treatment Process",
  pluralDisplayName: "Chlorination Treatment Processes",
  description: "A record of chlorination treatment applied to a water supply source or distribution segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    dosageMgL: dbl(),
    contactTimeMinutes: int(),
    isTreatmentComplete: bool(),
    initiationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWastewaterDischargeAttestation = defineObject({
  apiName: "WastewaterDischargeAttestation",
  displayName: "Wastewater Discharge Attestation",
  pluralDisplayName: "Wastewater Discharge Attestations",
  description: "A formal attestation documenting compliance of wastewater discharge parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dischargeAttestationId: str(),
    bodMgL: dbl(),
    codMgL: dbl(),
    totalSuspendedSolidsMgL: dbl(),
    isDischargePermitted: bool(),
    filingTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMizuhoReview = defineObject({
  apiName: "MizuhoReview",
  displayName: "Mizuho Governance Review",
  pluralDisplayName: "Mizuho Governance Reviews",
  description: "A governance review record for validating ontology artifacts and operational decisions within the Mizuho substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewId: str(),
    reviewerRole: str(),
    decisionOutcome: str(),
    isFinalized: bool(),
    reviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceHasAttestation = defineLink({
  apiName: "sourceHasAttestation",
  one: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterQualityAttestation,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceHasChlorination = defineLink({
  apiName: "sourceHasChlorination",
  one: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "chlorinationProcesses",
      displayName: "chlorinationProcesses",
      pluralDisplayName: "chlorinationProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChlorinationProcess,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentAffectsSource = defineLink({
  apiName: "incidentAffectsSource",
  one: {
    object: objWaterContaminationIncident,
    metadata: {
      apiName: "affectedSources",
      displayName: "affectedSources",
      pluralDisplayName: "affectedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceDischargesWastewater = defineLink({
  apiName: "sourceDischargesWastewater",
  one: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "dischargeAttestations",
      displayName: "dischargeAttestations",
      pluralDisplayName: "dischargeAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWastewaterDischargeAttestation,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversArtifact = defineLink({
  apiName: "reviewCoversArtifact",
  one: {
    object: objMizuhoReview,
    metadata: {
      apiName: "reviewedAttestations",
      displayName: "reviewedAttestations",
      pluralDisplayName: "reviewedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterQualityAttestation,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mizuhoWaterSanitationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mizuhoWaterSanitationGovernedRecords",
      displayName: "mizuhoWaterSanitationGovernedRecords",
      pluralDisplayName: "mizuhoWaterSanitationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mizuhoWaterSanitationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mizuhoWaterSanitationDomainItems",
      displayName: "mizuhoWaterSanitationDomainItems",
      pluralDisplayName: "mizuhoWaterSanitationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterWaterSource = defineCreateObjectAction({
  objectType: objWaterSupplySource,
  apiName: "register-water-source",
  displayName: "Register Water Source",
  description: "Formally register a new water supply source into the Mizuho community network with capacity and operational metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceId: reqStr(),
    sourceType: reqStr(),
    capacityLitersPerDay: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileQualityAttestation = defineCreateObjectAction({
  objectType: objWaterQualityAttestation,
  apiName: "file-quality-attestation",
  displayName: "File Water Quality Attestation",
  description: "File a water quality attestation record documenting pH, turbidity, and residual chlorine measurements for a source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    phLevel: reqDbl(),
    turbidityNtu: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportContaminationIncident = defineCreateObjectAction({
  objectType: objWaterContaminationIncident,
  apiName: "report-contamination-incident",
  displayName: "Report Contamination Incident",
  description: "Report a new water contamination incident with severity classification and affected population estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentId: reqStr(),
    severityLevel: reqStr(),
    affectedPopulationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveContaminationIncident = defineCreateObjectAction({
  objectType: objWaterContaminationIncident,
  apiName: "resolve-contamination-incident",
  displayName: "Resolve Contamination Incident",
  description: "Mark a contamination incident as resolved after remediation actions have been verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentId: reqStr(),
    severityLevel: reqStr(),
    affectedPopulationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyChlorinationTreatment = defineCreateObjectAction({
  objectType: objChlorinationProcess,
  apiName: "apply-chlorination-treatment",
  displayName: "Apply Chlorination Treatment",
  description: "Initiate and record a chlorination treatment process with dosage and contact time parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqStr(),
    dosageMgL: reqDbl(),
    contactTimeMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductGovernanceReview = defineCreateObjectAction({
  objectType: objMizuhoReview,
  apiName: "conduct-governance-review",
  displayName: "Conduct Governance Review",
  description: "Create a governance review record to validate and approve operational artifacts within the Mizuho substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewId: reqStr(),
    reviewerRole: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
