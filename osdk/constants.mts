export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7912" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-791-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.touroperatoroperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7912" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Tour Operator Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7912 tour operator activities covering package design, itinerary assembly, liability scope management, and vendor settlement governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tour-operator-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PackageTour": "entityId",
  "ItineraryComponent": "entityId",
  "LiabilityScope": "entityId",
  "VendorSettlement": "entityId",
  "OperatorProfile": "entityId",
  "GovernancePhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assemble-itinerary": {
    "objectType": "PackageTour",
    "primaryKey": "entityId"
  },
  "recompute-settlement": {
    "objectType": "VendorSettlement",
    "primaryKey": "entityId"
  },
  "escalate-settlement": {
    "objectType": "VendorSettlement",
    "primaryKey": "entityId"
  },
  "register-liability-scope": {
    "objectType": "LiabilityScope",
    "primaryKey": "entityId"
  },
  "advance-governance-phase": {
    "objectType": "GovernancePhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
