import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileQualityAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    coliformCount: {
      displayName: 'ColiformCount';
      multiplicity: false;
      nullable: true;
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
    passesThreshold: {
      displayName: 'PassesThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    residualChlorineMgL: {
      displayName: 'ResidualChlorineMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    turbidityNtu: {
      displayName: 'TurbidityNtu';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a formal water quality attestation with measured parameters and threshold compliance determination.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly coliformCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passesThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly residualChlorineMgL: ActionParam.PrimitiveType<'double'>;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly turbidityNtu: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a formal water quality attestation with measured parameters and threshold compliance determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileQualityAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileQualityAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a formal water quality attestation with measured parameters and threshold compliance determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [coliformCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passesThreshold]
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"double">} residualChlorineMgL
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"double">} turbidityNtu
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileQualityAttestation extends ActionDefinition<fileQualityAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileQualityAttestation';
    description: 'Records a formal water quality attestation with measured parameters and threshold compliance determination.';
    displayName: 'File Water Quality Attestation';
    modifiedEntities: {
      WaterQualityAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: fileQualityAttestation.ParamsDefinition;
    rid: 'ri.action.file-quality-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-quality-attestation';

    signatures: fileQualityAttestation.Signatures;
  };
  apiName: 'fileQualityAttestation';
  type: 'action';
  unsanitizedApiName: 'file-quality-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileQualityAttestation: fileQualityAttestation = {
  apiName: 'fileQualityAttestation',
  type: 'action',
  unsanitizedApiName: 'file-quality-attestation',
  osdkMetadata: $osdkMetadata,
};
