import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CongregationalMatter } from './CongregationalMatter.js';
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

export namespace CongregationalPhase {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'matterId'
    | 'phaseDuration'
    | 'phaseId'
    | 'phaseName'
    | 'phaseOrder'
    | 'phaseTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly matter: $SingleLinkAccessor<CongregationalMatter>;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterId'
     */
    readonly matterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseDuration'
     */
    readonly phaseDuration: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseOrder'
     */
    readonly phaseOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseTimestamp'
     */
    readonly phaseTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CongregationalPhase, CongregationalPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CongregationalPhase.Props = keyof CongregationalPhase.Props,
  > = $Osdk.Instance<CongregationalPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CongregationalPhase.Props = keyof CongregationalPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CongregationalPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CongregationalPhase';
  primaryKeyApiName: 'phaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CongregationalPhase.ObjectSet;
    props: CongregationalPhase.Props;
    linksType: CongregationalPhase.Links;
    strictProps: CongregationalPhase.StrictProps;
    requiredProps: 'phaseId';
    apiName: 'CongregationalPhase';
    description: 'A workflow phase in the congregational governance lifecycle tracking progression through operational stages.';
    displayName: 'Congregational Phase';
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
      matter: $ObjectMetadata.Link<CongregationalMatter, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'phaseId';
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterId'
       */
      matterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseDuration'
       */
      phaseDuration: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseOrder'
       */
      phaseOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseTimestamp'
       */
      phaseTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CongregationalPhase';
    status: 'ACTIVE';
    titleProperty: 'phaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const CongregationalPhase = {
  type: 'object',
  apiName: 'CongregationalPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'phaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CongregationalPhase',
  },
} satisfies CongregationalPhase & { internalDoNotUseMetadata: { rid: string } } as CongregationalPhase;
