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

export namespace WaterContaminationIncident {
  export type PropertyKeys =
    | 'affectedPopulationEstimate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentId'
    | 'incidentType'
    | 'isResolved'
    | 'reportedAt'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedSources: WaterSupplySource.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedPopulationEstimate'
     */
    readonly affectedPopulationEstimate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly incidentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IncidentType'
     */
    readonly incidentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportedAt'
     */
    readonly reportedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WaterContaminationIncident, WaterContaminationIncident.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterContaminationIncident.Props = keyof WaterContaminationIncident.Props,
  > = $Osdk.Instance<WaterContaminationIncident, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaterContaminationIncident.Props = keyof WaterContaminationIncident.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaterContaminationIncident extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaterContaminationIncident';
  primaryKeyApiName: 'incidentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaterContaminationIncident.ObjectSet;
    props: WaterContaminationIncident.Props;
    linksType: WaterContaminationIncident.Links;
    strictProps: WaterContaminationIncident.StrictProps;
    requiredProps: 'incidentId';
    apiName: 'WaterContaminationIncident';
    description: 'A recorded incident of water quality breach or contamination event requiring remediation.';
    displayName: 'Water Contamination Incident';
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
      affectedSources: $ObjectMetadata.Link<WaterSupplySource, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'incidentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedPopulationEstimate'
       */
      affectedPopulationEstimate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      incidentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentType'
       */
      incidentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportedAt'
       */
      reportedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.WaterContaminationIncident';
    status: 'ACTIVE';
    titleProperty: 'incidentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaterContaminationIncident = {
  type: 'object',
  apiName: 'WaterContaminationIncident',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'incidentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaterContaminationIncident',
  },
} satisfies WaterContaminationIncident & { internalDoNotUseMetadata: { rid: string } } as WaterContaminationIncident;
