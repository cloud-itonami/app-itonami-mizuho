import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mizuho under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWaterSupplySource = defineObject({
  apiName: "WaterSupplySource",
  displayName: "Water Supply Source",
  pluralDisplayName: "Water Supply Sources",
  description: "A registered water source (well, spring, river intake, or municipal connection) that feeds the community distribution network.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceType: str(),
    dailyCapacityLiters: int(),
    registeredAt: ts(),
    isActive: bool(),
    incidentId: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterQualityAttestation = defineObject({
  apiName: "WaterQualityAttestation",
  displayName: "Water Quality Attestation",
  pluralDisplayName: "Water Quality Attestations",
  description: "A formal attestation record documenting water quality parameters for a given source or distribution point.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    phLevel: dbl(),
    turbidityNtu: dbl(),
    residualChlorineMgL: dbl(),
    coliformCount: int(),
    attestedAt: ts(),
    passesThreshold: bool(),
    sourceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterContaminationIncident = defineObject({
  apiName: "WaterContaminationIncident",
  displayName: "Water Contamination Incident",
  pluralDisplayName: "Water Contamination Incidents",
  description: "A recorded incident of water quality breach or contamination event requiring remediation.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    severityLevel: int(),
    affectedPopulationEstimate: int(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWastewaterDischargeAttestation = defineObject({
  apiName: "WastewaterDischargeAttestation",
  displayName: "Wastewater Discharge Attestation",
  pluralDisplayName: "Wastewater Discharge Attestations",
  description: "A formal record of permitted wastewater discharge volumes and quality parameters.",
  primaryKeyPropertyApiName: "dischargeId",
  titlePropertyApiName: "dischargeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dischargeId: str(),
    dischargeVolumeLiters: int(),
    bodMgL: dbl(),
    codMgL: dbl(),
    dischargedAt: ts(),
    withinPermit: bool(),
    sourceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChlorinationProcess = defineObject({
  apiName: "ChlorinationProcess",
  displayName: "Chlorination Process",
  pluralDisplayName: "Chlorination Processes",
  description: "A record of chlorination treatment applied to water at a given point in the distribution system.",
  primaryKeyPropertyApiName: "processId",
  titlePropertyApiName: "processId",
  implementsInterfaces: interfaceMapping,
  properties: {
    processId: str(),
    targetSourceId: str(),
    chlorineDoseMgL: dbl(),
    contactTimeMinutes: int(),
    appliedAt: ts(),
    isEffective: bool(),
    sourceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMizuhoReview = defineObject({
  apiName: "MizuhoReview",
  displayName: "Mizuho Governance Review",
  pluralDisplayName: "Mizuho Governance Reviews",
  description: "A periodic governance review record for the mizuho actor's operations and compliance posture.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewPeriod: str(),
    findingsCount: int(),
    complianceScore: dbl(),
    conductedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
  manyForeignKeyProperty: "sourceId",
});

export const linkSourceTreatedByChlorination = defineLink({
  apiName: "sourceTreatedByChlorination",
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
  manyForeignKeyProperty: "sourceId",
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
  manyForeignKeyProperty: "incidentId",
});

export const linkSourceDischargesWastewater = defineLink({
  apiName: "sourceDischargesWastewater",
  one: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "dischargeRecords",
      displayName: "dischargeRecords",
      pluralDisplayName: "dischargeRecords",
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
  manyForeignKeyProperty: "sourceId",
});

export const linkReviewCoversSource = defineLink({
  apiName: "reviewCoversSource",
  one: {
    object: objMizuhoReview,
    metadata: {
      apiName: "reviewedSources",
      displayName: "reviewedSources",
      pluralDisplayName: "reviewedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterSupplySource,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const actionRegisterWaterSource = defineCreateObjectAction({
  objectType: objWaterSupplySource,
  apiName: "register-water-source",
  displayName: "Register Water Source",
  description: "Registers a new water supply source into the community distribution network with capacity and type metadata.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceType: reqStr(),
    dailyCapacityLiters: reqInt(),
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
  description: "Records a formal water quality attestation with measured parameters and threshold compliance determination.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    phLevel: reqDbl(),
    turbidityNtu: reqDbl(),
    residualChlorineMgL: reqDbl(),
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
  description: "Logs a water contamination incident with severity classification and affected population estimate.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    affectedPopulationEstimate: reqInt(),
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
  description: "Records a chlorination treatment event with dose, contact time, and efficacy determination.",
  status: "active",
  parameterConfiguration: {
    processId: reqStr(),
    targetSourceId: reqStr(),
    chlorineDoseMgL: reqDbl(),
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
  description: "Initiates and records a periodic governance review covering operational compliance and findings.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewPeriod: reqStr(),
    findingsCount: reqInt(),
    complianceScore: reqDbl(),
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
  description: "Marks a contamination incident as resolved after remediation actions have been verified.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    affectedPopulationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
