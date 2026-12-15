export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-eri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.erimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Eri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Eritrea Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs public-sector market-entry, company registration, and procurement compliance artifacts for Eritrea (ISO3166 ERI), including statute catalogs, culture catalogs, and market-entry phase tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/eri-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteCatalogEntry": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "CompanyRegistryRecord": "entityId",
  "ProcurementComplianceRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-catalog-entry": {
    "objectType": "StatuteCatalogEntry",
    "primaryKey": "entityId"
  },
  "register-company-registry-record": {
    "objectType": "CompanyRegistryRecord",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "enforce-procurement-compliance-rule": {
    "objectType": "ProcurementComplianceRule",
    "primaryKey": "entityId"
  },
  "verify-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
