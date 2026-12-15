import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SafeguardingAssessment } from './SafeguardingAssessment.js';
import type { CongregationalGovernor } from './CongregationalGovernor.js';
import type { CongregationalPhase } from './CongregationalPhase.js';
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

export namespace CongregationalMatter {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'intakeTimestamp'
    | 'isUrgent'
    | 'matterCategory'
    | 'matterId'
    | 'matterStatus'
    | 'matterTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessments: SafeguardingAssessment.ObjectSet;
    readonly governor: $SingleLinkAccessor<CongregationalGovernor>;
    readonly phases: CongregationalPhase.ObjectSet;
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
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUrgent'
     */
    readonly isUrgent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterCategory'
     */
    readonly matterCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterId'
     */
    readonly matterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MatterStatus'
     */
    readonly matterStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterTitle'
     */
    readonly matterTitle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CongregationalMatter, CongregationalMatter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CongregationalMatter.Props = keyof CongregationalMatter.Props,
  > = $Osdk.Instance<CongregationalMatter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CongregationalMatter.Props = keyof CongregationalMatter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CongregationalMatter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CongregationalMatter';
  primaryKeyApiName: 'matterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CongregationalMatter.ObjectSet;
    props: CongregationalMatter.Props;
    linksType: CongregationalMatter.Links;
    strictProps: CongregationalMatter.StrictProps;
    requiredProps: 'matterId';
    apiName: 'CongregationalMatter';
    description: 'An intake record representing a matter brought before a religious organization for administrative or safeguarding review.';
    displayName: 'Congregational Matter';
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
      assessments: $ObjectMetadata.Link<SafeguardingAssessment, true>;
      governor: $ObjectMetadata.Link<CongregationalGovernor, false>;
      phases: $ObjectMetadata.Link<CongregationalPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'matterId';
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
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUrgent'
       */
      isUrgent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterCategory'
       */
      matterCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterId'
       */
      matterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterStatus'
       */
      matterStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterTitle'
       */
      matterTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CongregationalMatter';
    status: 'ACTIVE';
    titleProperty: 'matterId';
    type: 'object';
    visibility: undefined;
  };
}

export const CongregationalMatter = {
  type: 'object',
  apiName: 'CongregationalMatter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'matterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CongregationalMatter',
  },
} satisfies CongregationalMatter & { internalDoNotUseMetadata: { rid: string } } as CongregationalMatter;
