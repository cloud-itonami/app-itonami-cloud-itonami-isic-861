export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-861" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-861-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hospitalactivitiescoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic861" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hospital Activities Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Administrative-only ontology for hospital back-office logistics coordination covering bed assignment, visitor scheduling, supply tracking, shift proposals, and facility safety flags." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hospital-activities-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BedAssignment": "entityId",
  "VisitorAccessSchedule": "entityId",
  "SupplyOrder": "entityId",
  "StaffShiftProposal": "entityId",
  "FacilitySafetyFlag": "entityId",
  "CoordinationLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-bed-turnover": {
    "objectType": "BedAssignment",
    "primaryKey": "entityId"
  },
  "confirm-visitor-slot": {
    "objectType": "VisitorAccessSchedule",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "approve-shift-proposal": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  },
  "resolve-safety-flag": {
    "objectType": "FacilitySafetyFlag",
    "primaryKey": "entityId"
  },
  "log-coordination-event": {
    "objectType": "CoordinationLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
