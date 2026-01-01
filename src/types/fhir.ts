/**
 * Nominal Types for FHIR resources to ensure semantic type safety.
 */

export type Brand<K, T> = K & { readonly __brand: T };

export type PatientId = Brand<string, "PatientId">;
export type PractitionerId = Brand<string, "PractitionerId">;
export type EncounterId = Brand<string, "EncounterId">;
export type OrganizationId = Brand<string, "OrganizationId">;
export type ImmunizationId = Brand<string, "ImmunizationId">;
export type MedicationRequestId = Brand<string, "MedicationRequestId">;
export type MedicationDispenseId = Brand<string, "MedicationDispenseId">;

export interface FHIRResource {
  resourceType: string;
  id?: string;
  meta?: {
    profile?: string[];
    lastUpdated?: string;
  };
}

export interface Identifier {
  system?: string;
  value?: string;
}

export interface HumanName {
  use?: string;
  text?: string;
  family?: string;
  given?: string[];
}

export interface Address {
  use?: string;
  type?: string;
  text?: string;
  line?: string[];
  city?: string;
  district?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface Patient extends FHIRResource {
  resourceType: "Patient";
  identifier?: Identifier[];
  name?: HumanName[];
  telecom?: any[];
  gender?: "male" | "female" | "other" | "unknown";
  birthDate?: string;
  address?: Address[];
}

export interface Practitioner extends FHIRResource {
  resourceType: "Practitioner";
  identifier?: Identifier[];
  name?: HumanName[];
}

export interface Immunization extends FHIRResource {
  resourceType: "Immunization";
  status: "completed" | "entered-in-error" | "not-done";
  vaccineCode: {
    coding: {
      system: string;
      code: string;
      display?: string;
    }[];
  };
  patient: {
    reference: string;
  };
  occurrenceDateTime: string;
}

export interface Bundle<T extends FHIRResource> extends FHIRResource {
  resourceType: "Bundle";
  type:
    | "document"
    | "message"
    | "transaction"
    | "transaction-response"
    | "batch"
    | "batch-response"
    | "history"
    | "searchset"
    | "collection";
  total?: number;
  entry?: {
    fullUrl?: string;
    resource?: T;
  }[];
}

export interface MedicationRequest extends FHIRResource {
  resourceType: "MedicationRequest";
  status:
    | "active"
    | "on-hold"
    | "cancelled"
    | "completed"
    | "entered-in-error"
    | "stopped"
    | "draft"
    | "unknown";
  intent:
    | "proposal"
    | "plan"
    | "order"
    | "original-order"
    | "reflex-order"
    | "filler-order"
    | "instance-order"
    | "option";
  medicationCodeableConcept: {
    coding: {
      system: string;
      code: string;
      display?: string;
    }[];
  };
  subject: {
    reference: string;
  };
  authoredOn?: string;
  requester?: {
    reference: string;
  };
}

export interface MedicationDispense extends FHIRResource {
  resourceType: "MedicationDispense";
  status:
    | "preparation"
    | "in-progress"
    | "cancelled"
    | "on-hold"
    | "completed"
    | "entered-in-error"
    | "stopped"
    | "declined"
    | "unknown";
  medicationCodeableConcept: {
    coding: {
      system: string;
      code: string;
      display?: string;
    }[];
  };
  subject: {
    reference: string;
  };
  authorizingPrescription?: {
    reference: string;
  }[];
  whenHandedOver?: string;
  quantity?: {
    value: number;
    unit: string;
    system: string;
    code: string;
  };
}
