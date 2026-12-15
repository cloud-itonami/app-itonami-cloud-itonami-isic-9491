import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeCongregationalMatter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterCategory: {
      displayName: 'MatterCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterId: {
      displayName: 'MatterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterStatus: {
      displayName: 'MatterStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    matterTitle: {
      displayName: 'MatterTitle';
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
   * Creates a new congregational matter record from an incoming request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterCategory: ActionParam.PrimitiveType<'string'>;

    readonly matterId: ActionParam.PrimitiveType<'string'>;

    readonly matterStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new congregational matter record from an incoming request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeCongregationalMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeCongregationalMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new congregational matter record from an incoming request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} matterCategory
 * @param {ActionParam.PrimitiveType<"string">} matterId
 * @param {ActionParam.PrimitiveType<"string">} [matterStatus]
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeCongregationalMatter extends ActionDefinition<intakeCongregationalMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeCongregationalMatter';
    description: 'Creates a new congregational matter record from an incoming request.';
    displayName: 'Intake Congregational Matter';
    modifiedEntities: {
      CongregationalMatter: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeCongregationalMatter.ParamsDefinition;
    rid: 'ri.action.intake-congregational-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-congregational-matter';

    signatures: intakeCongregationalMatter.Signatures;
  };
  apiName: 'intakeCongregationalMatter';
  type: 'action';
  unsanitizedApiName: 'intake-congregational-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeCongregationalMatter: intakeCongregationalMatter = {
  apiName: 'intakeCongregationalMatter',
  type: 'action',
  unsanitizedApiName: 'intake-congregational-matter',
  osdkMetadata: $osdkMetadata,
};
