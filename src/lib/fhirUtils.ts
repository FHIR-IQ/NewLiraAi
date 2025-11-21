import type { Bundle, Patient, Observation, Condition, MedicationRequest } from './types';
import { format, parseISO } from 'date-fns';

export const getPatient = (bundle: Bundle): Patient | undefined => {
    const entry = bundle.entry.find(e => e.resource.resourceType === 'Patient');
    return entry?.resource as Patient | undefined;
};

export const getPatientName = (patient?: Patient): string => {
    if (!patient?.name?.[0]) return 'Unknown Patient';
    const { given, family } = patient.name[0];
    return `${given.join(' ')} ${family}`;
};

export const getObservations = (bundle: Bundle, code?: string): Observation[] => {
    return bundle.entry
        .filter(e => e.resource.resourceType === 'Observation')
        .map(e => e.resource as Observation)
        .filter(obs => !code || obs.code.coding.some(c => c.code === code))
        .sort((a, b) => new Date(b.effectiveDateTime).getTime() - new Date(a.effectiveDateTime).getTime());
};

export const getConditions = (bundle: Bundle): Condition[] => {
    return bundle.entry
        .filter(e => e.resource.resourceType === 'Condition')
        .map(e => e.resource as Condition)
        .sort((a, b) => {
            const dateA = a.onsetDateTime || a.recordedDate || '';
            const dateB = b.onsetDateTime || b.recordedDate || '';
            return new Date(dateB).getTime() - new Date(dateA).getTime();
        });
};

export const getMedications = (bundle: Bundle): MedicationRequest[] => {
    return bundle.entry
        .filter(e => e.resource.resourceType === 'MedicationRequest')
        .map(e => e.resource as MedicationRequest)
        .sort((a, b) => new Date(b.authoredOn || '').getTime() - new Date(a.authoredOn || '').getTime());
};

export const formatFhirDate = (dateString?: string): string => {
    if (!dateString) return 'N/A';
    try {
        return format(parseISO(dateString), 'MMM d, yyyy');
    } catch (e) {
        return dateString;
    }
};

export const getBloodPressure = (obs: Observation) => {
    if (!obs.component) return null;
    const systolic = obs.component.find(c => c.code.coding.some(code => code.code === '8480-6'))?.valueQuantity.value;
    const diastolic = obs.component.find(c => c.code.coding.some(code => code.code === '8462-4'))?.valueQuantity.value;
    return { systolic, diastolic };
};
