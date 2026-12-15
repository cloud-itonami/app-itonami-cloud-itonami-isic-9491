export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9491" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-949-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.congregationalsafeguardingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9491" as const;
export const ONTOLOGY_DISPLAY_NAME = "Congregational Safeguarding Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9491 religious-organization operations covering matter intake, safeguarding assessment, pastoral-care referral, and doctrinal-statement publication." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/congregational-safeguarding-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CongregationalMatter": "matterId",
  "SafeguardingAssessment": "assessmentId",
  "PastoralCareReferral": "referralId",
  "DoctrinalStatement": "statementId",
  "CongregationalGovernor": "governorId",
  "CongregationalPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "intake-congregational-matter": {
    "objectType": "CongregationalMatter",
    "primaryKey": "matterId"
  },
  "conduct-safeguarding-assessment": {
    "objectType": "SafeguardingAssessment",
    "primaryKey": "assessmentId"
  },
  "issue-pastoral-care-referral": {
    "objectType": "PastoralCareReferral",
    "primaryKey": "referralId"
  },
  "publish-doctrinal-statement": {
    "objectType": "DoctrinalStatement",
    "primaryKey": "statementId"
  },
  "advance-congregational-phase": {
    "objectType": "CongregationalPhase",
    "primaryKey": "phaseId"
  },
  "appoint-congregational-governor": {
    "objectType": "CongregationalGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
