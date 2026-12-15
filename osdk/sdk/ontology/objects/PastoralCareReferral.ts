import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SafeguardingAssessment } from './SafeguardingAssessment.js';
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

export namespace PastoralCareReferral {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'followUpDate'
    | 'governanceStatus'
    | 'isAcknowledged'
    | 'referralId'
    | 'referralPriority'
    | 'referralReason'
    | 'referralTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<SafeguardingAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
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
     *   display name: 'FollowUpDate'
     */
    readonly followUpDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAcknowledged'
     */
    readonly isAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralId'
     */
    readonly referralId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReferralPriority'
     */
    readonly referralPriority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralReason'
     */
    readonly referralReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralTimestamp'
     */
    readonly referralTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PastoralCareReferral, PastoralCareReferral.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PastoralCareReferral.Props = keyof PastoralCareReferral.Props,
  > = $Osdk.Instance<PastoralCareReferral, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PastoralCareReferral.Props = keyof PastoralCareReferral.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PastoralCareReferral extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PastoralCareReferral';
  primaryKeyApiName: 'referralId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PastoralCareReferral.ObjectSet;
    props: PastoralCareReferral.Props;
    linksType: PastoralCareReferral.Links;
    strictProps: PastoralCareReferral.StrictProps;
    requiredProps: 'referralId';
    apiName: 'PastoralCareReferral';
    description: 'A referral record linking a safeguarding concern to pastoral care services for follow-up.';
    displayName: 'Pastoral Care Referral';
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
      assessment: $ObjectMetadata.Link<SafeguardingAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'referralId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FollowUpDate'
       */
      followUpDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcknowledged'
       */
      isAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralId'
       */
      referralId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralPriority'
       */
      referralPriority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralReason'
       */
      referralReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralTimestamp'
       */
      referralTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.PastoralCareReferral';
    status: 'ACTIVE';
    titleProperty: 'referralId';
    type: 'object';
    visibility: undefined;
  };
}

export const PastoralCareReferral = {
  type: 'object',
  apiName: 'PastoralCareReferral',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'referralId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PastoralCareReferral',
  },
} satisfies PastoralCareReferral & { internalDoNotUseMetadata: { rid: string } } as PastoralCareReferral;
