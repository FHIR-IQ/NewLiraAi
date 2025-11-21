export interface FhirResource {
  resourceType: string;
  id: string;
}

export interface Patient extends FhirResource {
  resourceType: 'Patient';
  name: Array<{
    use?: string;
    family: string;
    given: string[];
  }>;
  gender: string;
  birthDate: string;
  address?: Array<{
    line: string[];
    city: string;
    state: string;
    postalCode: string;
  }>;
}

export interface Observation extends FhirResource {
  resourceType: 'Observation';
  status: string;
  category?: Array<{
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
  }>;
  code: {
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
    text?: string;
  };
  subject: { reference: string };
  effectiveDateTime: string;
  valueQuantity?: {
    value: number;
    unit: string;
    system: string;
    code: string;
  };
  component?: Array<{
    code: {
      coding: Array<{
        system: string;
        code: string;
        display: string;
      }>;
      text?: string;
    };
    valueQuantity: {
      value: number;
      unit: string;
      system: string;
      code: string;
    };
  }>;
}

export interface Condition extends FhirResource {
  resourceType: 'Condition';
  clinicalStatus: {
    coding: Array<{
      system: string;
      code: string;
    }>;
  };
  verificationStatus?: {
    coding: Array<{
      system: string;
      code: string;
    }>;
  };
  code: {
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
    text?: string;
  };
  subject: { reference: string };
  onsetDateTime?: string;
  recordedDate?: string;
}

export interface MedicationRequest extends FhirResource {
  resourceType: 'MedicationRequest';
  status: string;
  intent: string;
  medicationCodeableConcept: {
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
    text?: string;
  };
  subject: { reference: string };
  authoredOn?: string;
  dosageInstruction?: Array<{
    text: string;
  }>;
}

export interface Immunization extends FhirResource {
  resourceType: 'Immunization';
  status: string;
  vaccineCode: {
    coding: Array<{
      system: string;
      code: string;
      display: string;
    }>;
    text?: string;
  };
  patient: { reference: string };
  occurrenceDateTime: string;
}

export interface Bundle {
  resourceType: 'Bundle';
  type: string;
  entry: Array<{
    resource: Patient | Observation | Condition | MedicationRequest | Immunization;
  }>;
}
