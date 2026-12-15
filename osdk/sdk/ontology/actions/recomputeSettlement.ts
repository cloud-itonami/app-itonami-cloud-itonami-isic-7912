import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedAmount: {
      displayName: 'EstimatedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    recomputedAmount: {
      displayName: 'RecomputedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requiresEscalation: {
      displayName: 'RequiresEscalation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Independently recomputes the settlement amount from component costs and vendor contracts, bypassing the advisor's self-reported figure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedAmount: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recomputedAmount: ActionParam.PrimitiveType<'double'>;

    readonly requiresEscalation: ActionParam.PrimitiveType<'boolean'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently recomputes the settlement amount from component costs and vendor contracts, bypassing the advisor's self-reported figure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently recomputes the settlement amount from component costs and vendor contracts, bypassing the advisor's self-reported figure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedAmount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} recomputedAmount
 * @param {ActionParam.PrimitiveType<"boolean">} requiresEscalation
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vendorName]
 */
export interface recomputeSettlement extends ActionDefinition<recomputeSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeSettlement';
    description: "Independently recomputes the settlement amount from component costs and vendor contracts, bypassing the advisor's self-reported figure.";
    displayName: 'Recompute Settlement';
    modifiedEntities: {
      VendorSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeSettlement.ParamsDefinition;
    rid: 'ri.action.recompute-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-settlement';

    signatures: recomputeSettlement.Signatures;
  };
  apiName: 'recomputeSettlement';
  type: 'action';
  unsanitizedApiName: 'recompute-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeSettlement: recomputeSettlement = {
  apiName: 'recomputeSettlement',
  type: 'action',
  unsanitizedApiName: 'recompute-settlement',
  osdkMetadata: $osdkMetadata,
};
