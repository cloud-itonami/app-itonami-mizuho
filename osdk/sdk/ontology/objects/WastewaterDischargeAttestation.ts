import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WaterSupplySource } from './WaterSupplySource.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WastewaterDischargeAttestation {
  export type PropertyKeys =
    | 'bodMgL'
    | 'codMgL'
    | 'createdAt'
    | 'dischargedAt'
    | 'dischargeId'
    | 'dischargeVolumeLiters'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'sourceId'
    | 'updatedAt'
    | 'validationDigest'
    | 'withinPermit';

  export interface Links {
    readonly source: $SingleLinkAccessor<WaterSupplySource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodMgL'
     */
    readonly bodMgL: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CodMgL'
     */
    readonly codMgL: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DischargedAt'
     */
    readonly dischargedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DischargeId'
     */
    readonly dischargeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DischargeVolumeLiters'
     */
    readonly dischargeVolumeLiters: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WithinPermit'
     */
    readonly withinPermit: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    WastewaterDischargeAttestation,
    WastewaterDischargeAttestation.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WastewaterDischargeAttestation.Props = keyof WastewaterDischargeAttestation.Props,
  > = $Osdk.Instance<WastewaterDischargeAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WastewaterDischargeAttestation.Props = keyof WastewaterDischargeAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WastewaterDischargeAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WastewaterDischargeAttestation';
  primaryKeyApiName: 'dischargeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WastewaterDischargeAttestation.ObjectSet;
    props: WastewaterDischargeAttestation.Props;
    linksType: WastewaterDischargeAttestation.Links;
    strictProps: WastewaterDischargeAttestation.StrictProps;
    requiredProps: 'dischargeId';
    apiName: 'WastewaterDischargeAttestation';
    description: 'A formal record of permitted wastewater discharge volumes and quality parameters.';
    displayName: 'Wastewater Discharge Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      source: $ObjectMetadata.Link<WaterSupplySource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dischargeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodMgL'
       */
      bodMgL: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CodMgL'
       */
      codMgL: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DischargedAt'
       */
      dischargedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DischargeId'
       */
      dischargeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DischargeVolumeLiters'
       */
      dischargeVolumeLiters: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WithinPermit'
       */
      withinPermit: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.WastewaterDischargeAttestation';
    status: 'ACTIVE';
    titleProperty: 'dischargeId';
    type: 'object';
    visibility: undefined;
  };
}

export const WastewaterDischargeAttestation = {
  type: 'object',
  apiName: 'WastewaterDischargeAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dischargeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WastewaterDischargeAttestation',
  },
} satisfies WastewaterDischargeAttestation & {
  internalDoNotUseMetadata: { rid: string };
} as WastewaterDischargeAttestation;
