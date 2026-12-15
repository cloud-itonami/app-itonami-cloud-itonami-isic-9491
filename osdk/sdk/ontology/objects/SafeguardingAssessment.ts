import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CongregationalMatter } from './CongregationalMatter.js';
import type { PastoralCareReferral } from './PastoralCareReferral.js';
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

export namespace SafeguardingAssessment {
  export type PropertyKeys =
    | 'assessmentId'
    | 'assessmentTimestamp'
    | 'assessorNotes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingCount'
    | 'governanceStatus'
    | 'isResolved'
    | 'matterId'
    | 'riskLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly matter: $SingleLinkAccessor<CongregationalMatter>;
    readonly referrals: PastoralCareReferral.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssessmentTimestamp'
     */
    readonly assessmentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessorNotes'
     */
    readonly assessorNotes: $PropType['string'] | undefined;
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
     *   display name: 'FindingCount'
     */
    readonly findingCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterId'
     */
    readonly matterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafeguardingAssessment, SafeguardingAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafeguardingAssessment.Props = keyof SafeguardingAssessment.Props,
  > = $Osdk.Instance<SafeguardingAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafeguardingAssessment.Props = keyof SafeguardingAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafeguardingAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafeguardingAssessment';
  primaryKeyApiName: 'assessmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafeguardingAssessment.ObjectSet;
    props: SafeguardingAssessment.Props;
    linksType: SafeguardingAssessment.Links;
    strictProps: SafeguardingAssessment.StrictProps;
    requiredProps: 'assessmentId';
    apiName: 'SafeguardingAssessment';
    description: 'A structured assessment record evaluating safeguarding concerns within a religious organization context.';
    displayName: 'Safeguarding Assessment';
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
      referrals: $ObjectMetadata.Link<PastoralCareReferral, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assessmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentTimestamp'
       */
      assessmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessorNotes'
       */
      assessorNotes: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FindingCount'
       */
      findingCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterId'
       */
      matterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SafeguardingAssessment';
    status: 'ACTIVE';
    titleProperty: 'assessmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafeguardingAssessment = {
  type: 'object',
  apiName: 'SafeguardingAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assessmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafeguardingAssessment',
  },
} satisfies SafeguardingAssessment & { internalDoNotUseMetadata: { rid: string } } as SafeguardingAssessment;
