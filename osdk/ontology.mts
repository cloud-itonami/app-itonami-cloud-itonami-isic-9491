import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9491 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCongregationalMatter = defineObject({
  apiName: "CongregationalMatter",
  displayName: "Congregational Matter",
  pluralDisplayName: "Congregational Matters",
  description: "An intake record representing a matter brought before a religious organization for administrative or safeguarding review.",
  primaryKeyPropertyApiName: "matterId",
  titlePropertyApiName: "matterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    matterId: str(),
    matterTitle: str(),
    matterCategory: str(),
    intakeTimestamp: ts(),
    isUrgent: bool(),
    matterStatus: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeguardingAssessment = defineObject({
  apiName: "SafeguardingAssessment",
  displayName: "Safeguarding Assessment",
  pluralDisplayName: "Safeguarding Assessments",
  description: "A structured assessment record evaluating safeguarding concerns within a religious organization context.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    riskLevel: str(),
    findingCount: int(),
    assessmentTimestamp: ts(),
    isResolved: bool(),
    assessorNotes: str(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPastoralCareReferral = defineObject({
  apiName: "PastoralCareReferral",
  displayName: "Pastoral Care Referral",
  pluralDisplayName: "Pastoral Care Referrals",
  description: "A referral record linking a safeguarding concern to pastoral care services for follow-up.",
  primaryKeyPropertyApiName: "referralId",
  titlePropertyApiName: "referralId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referralId: str(),
    referralReason: str(),
    referralTimestamp: ts(),
    isAcknowledged: bool(),
    followUpDate: ts(),
    referralPriority: int(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDoctrinalStatement = defineObject({
  apiName: "DoctrinalStatement",
  displayName: "Doctrinal Statement",
  pluralDisplayName: "Doctrinal Statements",
  description: "A published doctrinal statement or position paper issued by a religious organization.",
  primaryKeyPropertyApiName: "statementId",
  titlePropertyApiName: "statementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statementId: str(),
    statementTitle: str(),
    publicationTimestamp: ts(),
    isPublic: bool(),
    versionNumber: int(),
    statementBody: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCongregationalGovernor = defineObject({
  apiName: "CongregationalGovernor",
  displayName: "Congregational Governor",
  pluralDisplayName: "Congregational Governors",
  description: "A governance actor responsible for overseeing congregational operations and policy compliance.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    governanceRole: str(),
    appointmentTimestamp: ts(),
    isActive: bool(),
    oversightScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCongregationalPhase = defineObject({
  apiName: "CongregationalPhase",
  displayName: "Congregational Phase",
  pluralDisplayName: "Congregational Phases",
  description: "A workflow phase in the congregational governance lifecycle tracking progression through operational stages.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseTimestamp: ts(),
    isCompleted: bool(),
    phaseDuration: dbl(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasAssessment = defineLink({
  apiName: "matterHasAssessment",
  one: {
    object: objCongregationalMatter,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeguardingAssessment,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkAssessmentTriggersReferral = defineLink({
  apiName: "assessmentTriggersReferral",
  one: {
    object: objSafeguardingAssessment,
    metadata: {
      apiName: "referrals",
      displayName: "referrals",
      pluralDisplayName: "referrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPastoralCareReferral,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkGovernorOverseesMatter = defineLink({
  apiName: "governorOverseesMatter",
  one: {
    object: objCongregationalGovernor,
    metadata: {
      apiName: "oversightedMatters",
      displayName: "oversightedMatters",
      pluralDisplayName: "oversightedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCongregationalMatter,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorPublishesStatement = defineLink({
  apiName: "governorPublishesStatement",
  one: {
    object: objCongregationalGovernor,
    metadata: {
      apiName: "publishedStatements",
      displayName: "publishedStatements",
      pluralDisplayName: "publishedStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDoctrinalStatement,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkMatterProgressesPhase = defineLink({
  apiName: "matterProgressesPhase",
  one: {
    object: objCongregationalMatter,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCongregationalPhase,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const actionIntakeCongregationalMatter = defineCreateObjectAction({
  objectType: objCongregationalMatter,
  apiName: "intake-congregational-matter",
  displayName: "Intake Congregational Matter",
  description: "Creates a new congregational matter record from an incoming request.",
  status: "active",
  parameterConfiguration: {
    matterId: reqStr(),
    matterTitle: reqStr(),
    matterCategory: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafeguardingAssessment = defineCreateObjectAction({
  objectType: objSafeguardingAssessment,
  apiName: "conduct-safeguarding-assessment",
  displayName: "Conduct Safeguarding Assessment",
  description: "Initiates and records a safeguarding assessment linked to a matter.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    riskLevel: reqStr(),
    findingCount: reqInt(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePastoralCareReferral = defineCreateObjectAction({
  objectType: objPastoralCareReferral,
  apiName: "issue-pastoral-care-referral",
  displayName: "Issue Pastoral Care Referral",
  description: "Creates a pastoral care referral from an identified safeguarding concern.",
  status: "active",
  parameterConfiguration: {
    referralId: reqStr(),
    referralReason: reqStr(),
    referralTimestamp: reqTs(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDoctrinalStatement = defineCreateObjectAction({
  objectType: objDoctrinalStatement,
  apiName: "publish-doctrinal-statement",
  displayName: "Publish Doctrinal Statement",
  description: "Publishes a finalized doctrinal statement for internal or public distribution.",
  status: "active",
  parameterConfiguration: {
    statementId: reqStr(),
    statementTitle: reqStr(),
    publicationTimestamp: reqTs(),
    isPublic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCongregationalPhase = defineCreateObjectAction({
  objectType: objCongregationalPhase,
  apiName: "advance-congregational-phase",
  displayName: "Advance Congregational Phase",
  description: "Transitions a matter to the next phase in the congregational governance lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppointCongregationalGovernor = defineCreateObjectAction({
  objectType: objCongregationalGovernor,
  apiName: "appoint-congregational-governor",
  displayName: "Appoint Congregational Governor",
  description: "Registers a new governor appointment with governance role and oversight parameters.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    governanceRole: reqStr(),
    appointmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
