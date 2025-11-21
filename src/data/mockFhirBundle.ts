import type { Bundle } from '../lib/types';

export const mockBundle: Bundle = {
    resourceType: 'Bundle',
    type: 'collection',
    entry: [
        {
            resource: {
                resourceType: 'Patient',
                id: 'pat-1',
                name: [
                    {
                        use: 'official',
                        family: 'Jones',
                        given: ['Sarah', 'M.'],
                    },
                ],
                gender: 'female',
                birthDate: '1978-05-15',
                address: [
                    {
                        line: ['123 Maple Avenue'],
                        city: 'Springfield',
                        state: 'IL',
                        postalCode: '62704',
                    },
                ],
            },
        },
        // Conditions
        {
            resource: {
                resourceType: 'Condition',
                id: 'cond-1',
                clinicalStatus: { coding: [{ system: 'http://terminology.hl7.org/CodeSystem/condition-clinical', code: 'active' }] },
                code: { coding: [{ system: 'http://snomed.info/sct', code: '38341003', display: 'Hypertension' }], text: 'Hypertension' },
                subject: { reference: 'Patient/pat-1' },
                onsetDateTime: '2019-03-10',
                recordedDate: '2019-03-10',
            },
        },
        {
            resource: {
                resourceType: 'Condition',
                id: 'cond-2',
                clinicalStatus: { coding: [{ system: 'http://terminology.hl7.org/CodeSystem/condition-clinical', code: 'active' }] },
                code: { coding: [{ system: 'http://snomed.info/sct', code: '23986001', display: 'Thyroid nodule' }], text: 'Thyroid nodule' },
                subject: { reference: 'Patient/pat-1' },
                onsetDateTime: '2022-11-05',
                recordedDate: '2022-11-05',
            },
        },
        // Medications
        {
            resource: {
                resourceType: 'MedicationRequest',
                id: 'med-1',
                status: 'active',
                intent: 'order',
                medicationCodeableConcept: { coding: [{ system: 'http://www.nlm.nih.gov/research/umls/rxnorm', code: '197770', display: 'Lisinopril 10 MG Oral Tablet' }], text: 'Lisinopril 10 MG' },
                subject: { reference: 'Patient/pat-1' },
                authoredOn: '2023-01-15',
                dosageInstruction: [{ text: 'Take 1 tablet daily' }],
            },
        },
        // Vitals - Blood Pressure (Series)
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-bp-1',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs', display: 'Vital Signs' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '85354-9', display: 'Blood pressure panel with all children optional' }], text: 'Blood Pressure' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-10-01T09:00:00Z',
                component: [
                    { code: { coding: [{ system: 'http://loinc.org', code: '8480-6', display: 'Systolic blood pressure' }] }, valueQuantity: { value: 128, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                    { code: { coding: [{ system: 'http://loinc.org', code: '8462-4', display: 'Diastolic blood pressure' }] }, valueQuantity: { value: 82, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                ],
            },
        },
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-bp-2',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs', display: 'Vital Signs' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '85354-9', display: 'Blood pressure panel with all children optional' }], text: 'Blood Pressure' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-10-15T09:00:00Z',
                component: [
                    { code: { coding: [{ system: 'http://loinc.org', code: '8480-6', display: 'Systolic blood pressure' }] }, valueQuantity: { value: 125, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                    { code: { coding: [{ system: 'http://loinc.org', code: '8462-4', display: 'Diastolic blood pressure' }] }, valueQuantity: { value: 80, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                ],
            },
        },
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-bp-3',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs', display: 'Vital Signs' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '85354-9', display: 'Blood pressure panel with all children optional' }], text: 'Blood Pressure' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-11-01T09:00:00Z',
                component: [
                    { code: { coding: [{ system: 'http://loinc.org', code: '8480-6', display: 'Systolic blood pressure' }] }, valueQuantity: { value: 122, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                    { code: { coding: [{ system: 'http://loinc.org', code: '8462-4', display: 'Diastolic blood pressure' }] }, valueQuantity: { value: 78, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' } },
                ],
            },
        },
        // Vitals - Heart Rate
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-hr-1',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs', display: 'Vital Signs' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '8867-4', display: 'Heart rate' }], text: 'Heart Rate' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-11-01T09:00:00Z',
                valueQuantity: { value: 72, unit: 'beats/min', system: 'http://unitsofmeasure.org', code: '/min' },
            },
        },
        // Labs
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-lab-1',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'laboratory', display: 'Laboratory' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '2085-9', display: 'HDL Cholesterol' }], text: 'HDL Cholesterol' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-10-15T08:30:00Z',
                valueQuantity: { value: 45, unit: 'mg/dL', system: 'http://unitsofmeasure.org', code: 'mg/dL' },
            },
        },
        {
            resource: {
                resourceType: 'Observation',
                id: 'obs-lab-2',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'laboratory', display: 'Laboratory' }] }],
                code: { coding: [{ system: 'http://loinc.org', code: '2089-1', display: 'LDL Cholesterol' }], text: 'LDL Cholesterol' },
                subject: { reference: 'Patient/pat-1' },
                effectiveDateTime: '2023-10-15T08:30:00Z',
                valueQuantity: { value: 110, unit: 'mg/dL', system: 'http://unitsofmeasure.org', code: 'mg/dL' },
            },
        },
    ],
};
