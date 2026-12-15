import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assembleItinerary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandName: {
      displayName: 'BrandName';
      multiplicity: false;
      nullable: false;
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
    isBookable: {
      displayName: 'IsBookable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itineraryDays: {
      displayName: 'ItineraryDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalPrice: {
      displayName: 'TotalPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
  };

  /**
   * Triggers robotics-assisted assembly of itinerary components into a new or existing package tour.
   */
  export interface Params {
    readonly brandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBookable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itineraryDays: ActionParam.PrimitiveType<'integer'>;

    readonly totalPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers robotics-assisted assembly of itinerary components into a new or existing package tour.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assembleItinerary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assembleItinerary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers robotics-assisted assembly of itinerary components into a new or existing package tour.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBookable]
 * @param {ActionParam.PrimitiveType<"integer">} itineraryDays
 * @param {ActionParam.PrimitiveType<"double">} totalPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assembleItinerary extends ActionDefinition<assembleItinerary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assembleItinerary';
    description: 'Triggers robotics-assisted assembly of itinerary components into a new or existing package tour.';
    displayName: 'Assemble Itinerary';
    modifiedEntities: {
      PackageTour: {
        created: true;
        modified: false;
      };
    };
    parameters: assembleItinerary.ParamsDefinition;
    rid: 'ri.action.assemble-itinerary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assemble-itinerary';

    signatures: assembleItinerary.Signatures;
  };
  apiName: 'assembleItinerary';
  type: 'action';
  unsanitizedApiName: 'assemble-itinerary';
  osdkMetadata: typeof $osdkMetadata;
}

export const assembleItinerary: assembleItinerary = {
  apiName: 'assembleItinerary',
  type: 'action',
  unsanitizedApiName: 'assemble-itinerary',
  osdkMetadata: $osdkMetadata,
};
