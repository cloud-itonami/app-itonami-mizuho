import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WaterQualityAttestation } from './WaterQualityAttestation.js';
import type { ChlorinationProcess } from './ChlorinationProcess.js';
import type { WaterContaminationIncident } from './WaterContaminationIncident.js';
import type { WastewaterDischargeAttestation } from './WastewaterDischargeAttestation.js';
import type { MizuhoReview } from './MizuhoReview.js';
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

export namespace WaterSupplySource {
  export type PropertyKeys =
    | 'createdAt'
    | 'dailyCapacityLiters'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentId'
    | 'isActive'
    | 'registeredAt'
    | 'reviewId'
    | 'sourceId'
    | 'sourceName'
    | 'sourceType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: WaterQualityAttestation.ObjectSet;
    readonly chlorinationProcesses: ChlorinationProcess.ObjectSet;
    readonly dischargeRecords: WastewaterDischargeAttestation.ObjectSet;
    readonly incident: $SingleLinkAccessor<WaterContaminationIncident>;
    readonly review: $SingleLinkAccessor<MizuhoReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyCapacityLiters'
     */
    readonly dailyCapacityLiters: $PropType['integer'] | undefined;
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
     *   display name: 'IncidentId'
     */
    readonly incidentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceName'
     */
    readonly sourceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceType'
     */
    readonly sourceType: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WaterSupplySource, WaterSupplySource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterSupplySource.Props = keyof WaterSupplySource.Props,
  > = $Osdk.Instance<WaterSupplySource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterSupplySource.Props = keyof WaterSupplySource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaterSupplySource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaterSupplySource';
  primaryKeyApiName: 'sourceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaterSupplySource.ObjectSet;
    props: WaterSupplySource.Props;
    linksType: WaterSupplySource.Links;
    strictProps: WaterSupplySource.StrictProps;
    requiredProps: 'sourceId';
    apiName: 'WaterSupplySource';
    description: 'A registered water source (well, spring, river intake, or municipal connection) that feeds the community distribution network.';
    displayName: 'Water Supply Source';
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
      attestations: $ObjectMetadata.Link<WaterQualityAttestation, true>;
      chlorinationProcesses: $ObjectMetadata.Link<ChlorinationProcess, true>;
      dischargeRecords: $ObjectMetadata.Link<WastewaterDischargeAttestation, true>;
      incident: $ObjectMetadata.Link<WaterContaminationIncident, false>;
      review: $ObjectMetadata.Link<MizuhoReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sourceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyCapacityLiters'
       */
      dailyCapacityLiters: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IncidentId'
       */
      incidentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceName'
       */
      sourceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceType'
       */
      sourceType: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.WaterSupplySource';
    status: 'ACTIVE';
    titleProperty: 'sourceId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaterSupplySource = {
  type: 'object',
  apiName: 'WaterSupplySource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sourceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaterSupplySource',
  },
} satisfies WaterSupplySource & { internalDoNotUseMetadata: { rid: string } } as WaterSupplySource;
