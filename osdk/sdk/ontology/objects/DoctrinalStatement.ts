import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CongregationalGovernor } from './CongregationalGovernor.js';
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

export namespace DoctrinalStatement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'isPublic'
    | 'publicationTimestamp'
    | 'statementBody'
    | 'statementId'
    | 'statementTitle'
    | 'updatedAt'
    | 'validationDigest'
    | 'versionNumber';

  export interface Links {
    readonly governor: $SingleLinkAccessor<CongregationalGovernor>;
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
     *   display name: 'IsPublic'
     */
    readonly isPublic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationTimestamp'
     */
    readonly publicationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementBody'
     */
    readonly statementBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementId'
     */
    readonly statementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StatementTitle'
     */
    readonly statementTitle: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VersionNumber'
     */
    readonly versionNumber: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DoctrinalStatement, DoctrinalStatement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DoctrinalStatement.Props = keyof DoctrinalStatement.Props,
  > = $Osdk.Instance<DoctrinalStatement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DoctrinalStatement.Props = keyof DoctrinalStatement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DoctrinalStatement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DoctrinalStatement';
  primaryKeyApiName: 'statementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DoctrinalStatement.ObjectSet;
    props: DoctrinalStatement.Props;
    linksType: DoctrinalStatement.Links;
    strictProps: DoctrinalStatement.StrictProps;
    requiredProps: 'statementId';
    apiName: 'DoctrinalStatement';
    description: 'A published doctrinal statement or position paper issued by a religious organization.';
    displayName: 'Doctrinal Statement';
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
      governor: $ObjectMetadata.Link<CongregationalGovernor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statementId';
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
       *   display name: 'IsPublic'
       */
      isPublic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationTimestamp'
       */
      publicationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementBody'
       */
      statementBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementId'
       */
      statementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementTitle'
       */
      statementTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VersionNumber'
       */
      versionNumber: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DoctrinalStatement';
    status: 'ACTIVE';
    titleProperty: 'statementId';
    type: 'object';
    visibility: undefined;
  };
}

export const DoctrinalStatement = {
  type: 'object',
  apiName: 'DoctrinalStatement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DoctrinalStatement',
  },
} satisfies DoctrinalStatement & { internalDoNotUseMetadata: { rid: string } } as DoctrinalStatement;
