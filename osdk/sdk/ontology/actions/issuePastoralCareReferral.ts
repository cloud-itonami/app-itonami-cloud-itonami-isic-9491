import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issuePastoralCareReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    followUpDate: {
      displayName: 'FollowUpDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    referralId: {
      displayName: 'ReferralId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralPriority: {
      displayName: 'ReferralPriority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    referralReason: {
      displayName: 'ReferralReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralTimestamp: {
      displayName: 'ReferralTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a pastoral care referral from an identified safeguarding concern.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly referralId: ActionParam.PrimitiveType<'string'>;

    readonly referralPriority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly referralReason: ActionParam.PrimitiveType<'string'>;

    readonly referralTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a pastoral care referral from an identified safeguarding concern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issuePastoralCareReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issuePastoralCareReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a pastoral care referral from an identified safeguarding concern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [followUpDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAcknowledged
 * @param {ActionParam.PrimitiveType<"string">} referralId
 * @param {ActionParam.PrimitiveType<"integer">} [referralPriority]
 * @param {ActionParam.PrimitiveType<"string">} referralReason
 * @param {ActionParam.PrimitiveType<"timestamp">} referralTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issuePastoralCareReferral extends ActionDefinition<issuePastoralCareReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePastoralCareReferral';
    description: 'Creates a pastoral care referral from an identified safeguarding concern.';
    displayName: 'Issue Pastoral Care Referral';
    modifiedEntities: {
      PastoralCareReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: issuePastoralCareReferral.ParamsDefinition;
    rid: 'ri.action.issue-pastoral-care-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-pastoral-care-referral';

    signatures: issuePastoralCareReferral.Signatures;
  };
  apiName: 'issuePastoralCareReferral';
  type: 'action';
  unsanitizedApiName: 'issue-pastoral-care-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const issuePastoralCareReferral: issuePastoralCareReferral = {
  apiName: 'issuePastoralCareReferral',
  type: 'action',
  unsanitizedApiName: 'issue-pastoral-care-referral',
  osdkMetadata: $osdkMetadata,
};
