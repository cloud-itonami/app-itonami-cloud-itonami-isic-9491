import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appointCongregationalGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentTimestamp: {
      displayName: 'AppointmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceRole: {
      displayName: 'GovernanceRole';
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
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    oversightScore: {
      displayName: 'OversightScore';
      multiplicity: false;
      nullable: true;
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
   * Registers a new governor appointment with governance role and oversight parameters.
   */
  export interface Params {
    readonly appointmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceRole: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly oversightScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new governor appointment with governance role and oversight parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appointCongregationalGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appointCongregationalGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new governor appointment with governance role and oversight parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appointmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceRole
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [oversightScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appointCongregationalGovernor extends ActionDefinition<appointCongregationalGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appointCongregationalGovernor';
    description: 'Registers a new governor appointment with governance role and oversight parameters.';
    displayName: 'Appoint Congregational Governor';
    modifiedEntities: {
      CongregationalGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: appointCongregationalGovernor.ParamsDefinition;
    rid: 'ri.action.appoint-congregational-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'appoint-congregational-governor';

    signatures: appointCongregationalGovernor.Signatures;
  };
  apiName: 'appointCongregationalGovernor';
  type: 'action';
  unsanitizedApiName: 'appoint-congregational-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const appointCongregationalGovernor: appointCongregationalGovernor = {
  apiName: 'appointCongregationalGovernor',
  type: 'action',
  unsanitizedApiName: 'appoint-congregational-governor',
  osdkMetadata: $osdkMetadata,
};
