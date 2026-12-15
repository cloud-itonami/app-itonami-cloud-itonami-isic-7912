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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7912 under ADR-2608130100 and ADR-0093.",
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

export const objPackageTour = defineObject({
  apiName: "PackageTour",
  displayName: "Package Tour",
  pluralDisplayName: "Package Tours",
  description: "A branded travel package assembled from multiple components (flights, accommodation, transfers, excursions) and sold under the operator's own brand.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    brandName: str(),
    itineraryDays: int(),
    totalPrice: dbl(),
    isBookable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItineraryComponent = defineObject({
  apiName: "ItineraryComponent",
  displayName: "Itinerary Component",
  pluralDisplayName: "Itinerary Components",
  description: "An individual travel component (flight, accommodation, transfer, excursion) that forms part of a package tour.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentType: str(),
    vendorRef: str(),
    unitCost: dbl(),
    isConfirmed: bool(),
    scheduledDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLiabilityScope = defineObject({
  apiName: "LiabilityScope",
  displayName: "Liability Scope",
  pluralDisplayName: "Liability Scopes",
  description: "Organizer liability scope record defining the boundaries of the operator's legal responsibility for a given package or tour segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeCategory: str(),
    coverageLimit: dbl(),
    isBonded: bool(),
    regulatorRef: str(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSettlement = defineObject({
  apiName: "VendorSettlement",
  displayName: "Vendor Settlement",
  pluralDisplayName: "Vendor Settlements",
  description: "A settlement record for payment to a travel-component vendor, with threshold-based human escalation for large amounts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    estimatedAmount: dbl(),
    recomputedAmount: dbl(),
    requiresEscalation: bool(),
    vendorName: str(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Qualified operator record maintaining bonding, consumer-protection compliance history, and robotics-assistance configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    complianceScore: dbl(),
    roboticsEnabled: bool(),
    licenseExpiry: ts(),
    activePackages: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Governance Phase",
  pluralDisplayName: "Governance Phases",
  description: "A phase in the tour-operator governance lifecycle (design, assembly, settlement, reconciliation) tracked by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    isComplete: bool(),
    startedAt: ts(),
    completedAt: ts(),
    governorRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPackageContainsComponent = defineLink({
  apiName: "packageContainsComponent",
  one: {
    object: objPackageTour,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItineraryComponent,
    metadata: {
      apiName: "parentPackage",
      displayName: "parentPackage",
      pluralDisplayName: "parentPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPackageCoveredByScope = defineLink({
  apiName: "packageCoveredByScope",
  one: {
    object: objPackageTour,
    metadata: {
      apiName: "liabilityScopes",
      displayName: "liabilityScopes",
      pluralDisplayName: "liabilityScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiabilityScope,
    metadata: {
      apiName: "coveredPackage",
      displayName: "coveredPackage",
      pluralDisplayName: "coveredPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementForComponent = defineLink({
  apiName: "settlementForComponent",
  one: {
    object: objVendorSettlement,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItineraryComponent,
    metadata: {
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesPackage = defineLink({
  apiName: "operatorManagesPackage",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "managedPackages",
      displayName: "managedPackages",
      pluralDisplayName: "managedPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackageTour,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernsPackage = defineLink({
  apiName: "phaseGovernsPackage",
  one: {
    object: objGovernancePhase,
    metadata: {
      apiName: "governedPackages",
      displayName: "governedPackages",
      pluralDisplayName: "governedPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackageTour,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssembleItinerary = defineCreateObjectAction({
  objectType: objPackageTour,
  apiName: "assemble-itinerary",
  displayName: "Assemble Itinerary",
  description: "Triggers robotics-assisted assembly of itinerary components into a new or existing package tour.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    itineraryDays: reqInt(),
    totalPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeSettlement = defineCreateObjectAction({
  objectType: objVendorSettlement,
  apiName: "recompute-settlement",
  displayName: "Recompute Settlement",
  description: "Independently recomputes the settlement amount from component costs and vendor contracts, bypassing the advisor's self-reported figure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimatedAmount: reqDbl(),
    recomputedAmount: reqDbl(),
    requiresEscalation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSettlement = defineCreateObjectAction({
  objectType: objVendorSettlement,
  apiName: "escalate-settlement",
  displayName: "Escalate Settlement",
  description: "Routes a settlement to human review when the recomputed amount exceeds the governance threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimatedAmount: reqDbl(),
    recomputedAmount: reqDbl(),
    requiresEscalation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLiabilityScope = defineCreateObjectAction({
  objectType: objLiabilityScope,
  apiName: "register-liability-scope",
  displayName: "Register Liability Scope",
  description: "Creates or updates a liability scope record and links it to the operator's bonding and consumer-protection compliance history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scopeCategory: reqStr(),
    coverageLimit: reqDbl(),
    isBonded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernancePhase = defineCreateObjectAction({
  objectType: objGovernancePhase,
  apiName: "advance-governance-phase",
  displayName: "Advance Governance Phase",
  description: "Transitions a governance phase from in-progress to complete, recording the governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    isComplete: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
