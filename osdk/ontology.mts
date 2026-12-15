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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-861 under ADR-2608130100 and ADR-0093.",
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

export const objBedAssignment = defineObject({
  apiName: "BedAssignment",
  displayName: "Bed Assignment",
  pluralDisplayName: "Bed Assignments",
  description: "A physical bed or room assignment record tracking availability and turnover scheduling for non-clinical logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomCode: str(),
    bedNumber: int(),
    isAvailable: bool(),
    turnoverScheduledAt: ts(),
    lastUpdatedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisitorAccessSchedule = defineObject({
  apiName: "VisitorAccessSchedule",
  displayName: "Visitor Access Schedule",
  pluralDisplayName: "Visitor Access Schedules",
  description: "A scheduled time slot for visitor or family member access coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitorName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isConfirmed: bool(),
    accessZone: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A non-clinical supply order for linens, food service, or administrative materials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    quantity: int(),
    isFulfilled: bool(),
    requestedAt: ts(),
    estimatedDeliveryAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "An administrative roster proposal for non-clinical shift coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedStaffId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilitySafetyFlag = defineObject({
  apiName: "FacilitySafetyFlag",
  displayName: "Facility Safety Flag",
  pluralDisplayName: "Facility Safety Flags",
  description: "A non-clinical facility hazard or equipment maintenance flag for tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    locationCode: str(),
    severityLevel: int(),
    isResolved: bool(),
    flaggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationLog = defineObject({
  apiName: "CoordinationLog",
  displayName: "Coordination Log",
  pluralDisplayName: "Coordination Logs",
  description: "An audit ledger entry recording administrative coordination actions and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBedAssignedToRoom = defineLink({
  apiName: "bedAssignedToRoom",
  one: {
    object: objBedAssignment,
    metadata: {
      apiName: "coordinationLogs",
      displayName: "coordinationLogs",
      pluralDisplayName: "coordinationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLog,
    metadata: {
      apiName: "bedAssignment",
      displayName: "bedAssignment",
      pluralDisplayName: "bedAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVisitorScheduleForZone = defineLink({
  apiName: "visitorScheduleForZone",
  one: {
    object: objVisitorAccessSchedule,
    metadata: {
      apiName: "coordinationLogs",
      displayName: "coordinationLogs",
      pluralDisplayName: "coordinationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLog,
    metadata: {
      apiName: "visitorAccessSchedule",
      displayName: "visitorAccessSchedule",
      pluralDisplayName: "visitorAccessSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderTrackedBy = defineLink({
  apiName: "supplyOrderTrackedBy",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "coordinationLogs",
      displayName: "coordinationLogs",
      pluralDisplayName: "coordinationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLog,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalAuditedBy = defineLink({
  apiName: "shiftProposalAuditedBy",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "coordinationLogs",
      displayName: "coordinationLogs",
      pluralDisplayName: "coordinationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLog,
    metadata: {
      apiName: "staffShiftProposal",
      displayName: "staffShiftProposal",
      pluralDisplayName: "staffShiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyFlagResolvedBy = defineLink({
  apiName: "safetyFlagResolvedBy",
  one: {
    object: objFacilitySafetyFlag,
    metadata: {
      apiName: "coordinationLogs",
      displayName: "coordinationLogs",
      pluralDisplayName: "coordinationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLog,
    metadata: {
      apiName: "facilitySafetyFlag",
      displayName: "facilitySafetyFlag",
      pluralDisplayName: "facilitySafetyFlag",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignBedTurnover = defineCreateObjectAction({
  objectType: objBedAssignment,
  apiName: "assign-bed-turnover",
  displayName: "Assign Bed Turnover",
  description: "Schedule a room turnover and mark the bed as available for reassignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomCode: reqStr(),
    bedNumber: reqInt(),
    isAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmVisitorSlot = defineCreateObjectAction({
  objectType: objVisitorAccessSchedule,
  apiName: "confirm-visitor-slot",
  displayName: "Confirm Visitor Slot",
  description: "Confirm a scheduled visitor access time slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitorName: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Mark a non-clinical supply order as fully fulfilled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    quantity: reqInt(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveShiftProposal = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "approve-shift-proposal",
  displayName: "Approve Shift Proposal",
  description: "Administratively approve a proposed staff shift for the roster.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedStaffId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyFlag = defineCreateObjectAction({
  objectType: objFacilitySafetyFlag,
  apiName: "resolve-safety-flag",
  displayName: "Resolve Safety Flag",
  description: "Mark a facility hazard or maintenance flag as resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    locationCode: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCoordinationEvent = defineCreateObjectAction({
  objectType: objCoordinationLog,
  apiName: "log-coordination-event",
  displayName: "Log Coordination Event",
  description: "Record an administrative coordination action in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
