import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveContaminationIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedPopulationEstimate: {
      displayName: 'AffectedPopulationEstimate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a contamination incident as resolved after remediation actions have been verified.
   */
  export interface Params {
    readonly affectedPopulationEstimate: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId: ActionParam.PrimitiveType<'string'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a contamination incident as resolved after remediation actions have been verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveContaminationIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveContaminationIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a contamination incident as resolved after remediation actions have been verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedPopulationEstimate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentId
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveContaminationIncident extends ActionDefinition<resolveContaminationIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveContaminationIncident';
    description: 'Marks a contamination incident as resolved after remediation actions have been verified.';
    displayName: 'Resolve Contamination Incident';
    modifiedEntities: {
      WaterContaminationIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveContaminationIncident.ParamsDefinition;
    rid: 'ri.action.resolve-contamination-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-contamination-incident';

    signatures: resolveContaminationIncident.Signatures;
  };
  apiName: 'resolveContaminationIncident';
  type: 'action';
  unsanitizedApiName: 'resolve-contamination-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveContaminationIncident: resolveContaminationIncident = {
  apiName: 'resolveContaminationIncident',
  type: 'action',
  unsanitizedApiName: 'resolve-contamination-incident',
  osdkMetadata: $osdkMetadata,
};
