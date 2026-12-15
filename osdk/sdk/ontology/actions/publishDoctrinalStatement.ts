import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishDoctrinalStatement {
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    publicationTimestamp: {
      displayName: 'PublicationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    statementBody: {
      displayName: 'StatementBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statementId: {
      displayName: 'StatementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statementTitle: {
      displayName: 'StatementTitle';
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
    versionNumber: {
      displayName: 'VersionNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Publishes a finalized doctrinal statement for internal or public distribution.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPublic: ActionParam.PrimitiveType<'boolean'>;

    readonly publicationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly statementBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly statementId: ActionParam.PrimitiveType<'string'>;

    readonly statementTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionNumber?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a finalized doctrinal statement for internal or public distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishDoctrinalStatement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDoctrinalStatement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a finalized doctrinal statement for internal or public distribution.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isPublic
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [statementBody]
 * @param {ActionParam.PrimitiveType<"string">} statementId
 * @param {ActionParam.PrimitiveType<"string">} statementTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [versionNumber]
 */
export interface publishDoctrinalStatement extends ActionDefinition<publishDoctrinalStatement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDoctrinalStatement';
    description: 'Publishes a finalized doctrinal statement for internal or public distribution.';
    displayName: 'Publish Doctrinal Statement';
    modifiedEntities: {
      DoctrinalStatement: {
        created: true;
        modified: false;
      };
    };
    parameters: publishDoctrinalStatement.ParamsDefinition;
    rid: 'ri.action.publish-doctrinal-statement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-doctrinal-statement';

    signatures: publishDoctrinalStatement.Signatures;
  };
  apiName: 'publishDoctrinalStatement';
  type: 'action';
  unsanitizedApiName: 'publish-doctrinal-statement';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDoctrinalStatement: publishDoctrinalStatement = {
  apiName: 'publishDoctrinalStatement',
  type: 'action',
  unsanitizedApiName: 'publish-doctrinal-statement',
  osdkMetadata: $osdkMetadata,
};
