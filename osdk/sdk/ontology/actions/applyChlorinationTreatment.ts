import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyChlorinationTreatment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    chlorineDoseMgL: {
      displayName: 'ChlorineDoseMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    contactTimeMinutes: {
      displayName: 'ContactTimeMinutes';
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
    isEffective: {
      displayName: 'IsEffective';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processId: {
      displayName: 'ProcessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetSourceId: {
      displayName: 'TargetSourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a chlorination treatment event with dose, contact time, and efficacy determination.
   */
  export interface Params {
    readonly appliedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly chlorineDoseMgL: ActionParam.PrimitiveType<'double'>;

    readonly contactTimeMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEffective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processId: ActionParam.PrimitiveType<'string'>;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetSourceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a chlorination treatment event with dose, contact time, and efficacy determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyChlorinationTreatment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyChlorinationTreatment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a chlorination treatment event with dose, contact time, and efficacy determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedAt]
 * @param {ActionParam.PrimitiveType<"double">} chlorineDoseMgL
 * @param {ActionParam.PrimitiveType<"integer">} contactTimeMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEffective]
 * @param {ActionParam.PrimitiveType<"string">} processId
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"string">} targetSourceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyChlorinationTreatment extends ActionDefinition<applyChlorinationTreatment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyChlorinationTreatment';
    description: 'Records a chlorination treatment event with dose, contact time, and efficacy determination.';
    displayName: 'Apply Chlorination Treatment';
    modifiedEntities: {
      ChlorinationProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: applyChlorinationTreatment.ParamsDefinition;
    rid: 'ri.action.apply-chlorination-treatment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-chlorination-treatment';

    signatures: applyChlorinationTreatment.Signatures;
  };
  apiName: 'applyChlorinationTreatment';
  type: 'action';
  unsanitizedApiName: 'apply-chlorination-treatment';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyChlorinationTreatment: applyChlorinationTreatment = {
  apiName: 'applyChlorinationTreatment',
  type: 'action',
  unsanitizedApiName: 'apply-chlorination-treatment',
  osdkMetadata: $osdkMetadata,
};
