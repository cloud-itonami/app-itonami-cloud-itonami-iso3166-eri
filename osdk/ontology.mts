import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objStatuteCatalogEntry = defineObject({
  apiName: "StatuteCatalogEntry",
  displayName: "Statute Catalog Entry",
  pluralDisplayName: "Statute Catalog Entrys",
  description: "A single sourced entry in the Eritrea statute catalog, keyed by uppercase ISO3 code, citing a verified source URL.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    statuteTitle: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single sourced entry in the Eritrea country-level regional-culture catalog, covering national dishes, protected products, beverages, crafts, festivals, or heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    itemName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the Eritrea public-sector market-entry process, tracked through the market-entry governor and phase state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistryRecord = defineObject({
  apiName: "CompanyRegistryRecord",
  displayName: "Company Registry Record",
  pluralDisplayName: "Company Registry Records",
  description: "A record in the Eritrea company registry, representing a business entity registered for public procurement participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    legalName: str(),
    registrationDate: ts(),
    isActive: bool(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementComplianceRule = defineObject({
  apiName: "ProcurementComplianceRule",
  displayName: "Procurement Compliance Rule",
  pluralDisplayName: "Procurement Compliance Rules",
  description: "A compliance rule derived from statute catalog entries, governing eligibility and conduct in Eritrea public procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    severity: str(),
    effectiveFrom: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatuteSupportsComplianceRule = defineLink({
  apiName: "statuteSupportsComplianceRule",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "complianceRules",
      displayName: "complianceRules",
      pluralDisplayName: "complianceRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementComplianceRule,
    metadata: {
      apiName: "supportingStatute",
      displayName: "supportingStatute",
      pluralDisplayName: "supportingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanySubjectToComplianceRule = defineLink({
  apiName: "companySubjectToComplianceRule",
  one: {
    object: objCompanyRegistryRecord,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementComplianceRule,
    metadata: {
      apiName: "subjectCompany",
      displayName: "subjectCompany",
      pluralDisplayName: "subjectCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseAppliesToCompany = defineLink({
  apiName: "marketEntryPhaseAppliesToCompany",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredCompanies",
      displayName: "registeredCompanies",
      pluralDisplayName: "registeredCompanies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistryRecord,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureCatalogCoversCountry = defineLink({
  apiName: "cultureCatalogCoversCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "statuteEntries",
      displayName: "statuteEntries",
      pluralDisplayName: "statuteEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "cultureEntry",
      displayName: "cultureEntry",
      pluralDisplayName: "cultureEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatuteCatalogEntry = defineCreateObjectAction({
  objectType: objStatuteCatalogEntry,
  apiName: "verify-statute-catalog-entry",
  displayName: "Verify Statute Catalog Entry",
  description: "Marks a statute catalog entry as verified after confirming its source URL was fetched and read, setting isVerified to true and recording the retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    statuteTitle: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCompanyRegistryRecord = defineCreateObjectAction({
  objectType: objCompanyRegistryRecord,
  apiName: "register-company-registry-record",
  displayName: "Register Company Registry Record",
  description: "Creates or updates a company registry record with registration details, setting isActive based on current standing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry phase from active to completed, recording the completion timestamp and unblocking downstream phases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceProcurementComplianceRule = defineCreateObjectAction({
  objectType: objProcurementComplianceRule,
  apiName: "enforce-procurement-compliance-rule",
  displayName: "Enforce Procurement Compliance Rule",
  description: "Toggles enforcement status of a procurement compliance rule, recording when enforcement begins or ceases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "verify-culture-catalog-entry",
  displayName: "Verify Culture Catalog Entry",
  description: "Marks a culture catalog entry as verified after confirming its source URL was fetched and read, ensuring no fabricated entries exist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    itemName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
