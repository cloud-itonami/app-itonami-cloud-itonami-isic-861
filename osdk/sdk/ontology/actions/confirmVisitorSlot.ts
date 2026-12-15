import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmVisitorSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessZone: {
      displayName: 'AccessZone';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    visitorName: {
      displayName: 'VisitorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Confirm a scheduled visitor access time slot.
   */
  export interface Params {
    readonly accessZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm a scheduled visitor access time slot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmVisitorSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmVisitorSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm a scheduled visitor access time slot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accessZone]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} visitorName
 */
export interface confirmVisitorSlot extends ActionDefinition<confirmVisitorSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmVisitorSlot';
    description: 'Confirm a scheduled visitor access time slot.';
    displayName: 'Confirm Visitor Slot';
    modifiedEntities: {
      VisitorAccessSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmVisitorSlot.ParamsDefinition;
    rid: 'ri.action.confirm-visitor-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-visitor-slot';

    signatures: confirmVisitorSlot.Signatures;
  };
  apiName: 'confirmVisitorSlot';
  type: 'action';
  unsanitizedApiName: 'confirm-visitor-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmVisitorSlot: confirmVisitorSlot = {
  apiName: 'confirmVisitorSlot',
  type: 'action',
  unsanitizedApiName: 'confirm-visitor-slot',
  osdkMetadata: $osdkMetadata,
};
