import React from 'react';
import { FileText, Pill, Activity, ChevronRight } from 'lucide-react';
import type { Bundle, Condition, MedicationRequest, Observation } from '../lib/types';
import { formatFhirDate } from '../lib/fhirUtils';

interface RecordsProps {
    bundle: Bundle;
}

export const Records: React.FC<RecordsProps> = ({ bundle }) => {
    const labs = bundle.entry.filter(e => e.resource.resourceType === 'Observation' && (e.resource as Observation).category?.[0]?.coding[0].code === 'laboratory');
    const meds = bundle.entry.filter(e => e.resource.resourceType === 'MedicationRequest');
    const conditions = bundle.entry.filter(e => e.resource.resourceType === 'Condition');

    const Section = ({ title, icon: Icon, count, children }: { title: string, icon: React.ElementType, count: number, children: React.ReactNode }) => (
        <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Icon size={20} />
                    </div>
                    {title}
                    <span className="ml-2 text-sm font-normal text-text-secondary bg-background px-2 py-0.5 rounded-full border border-border">
                        {count}
                    </span>
                </h2>
            </div>
            <div className="grid gap-4">
                {children}
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold">Health Records</h1>

            <Section title="Lab Results" icon={FileText} count={labs.length}>
                {labs.map(entry => {
                    const obs = entry.resource as Observation;
                    return (
                        <div key={obs.id} className="card flex items-center justify-between p-4 cursor-pointer hover:border-primary transition-colors group">
                            <div>
                                <p className="font-bold text-text-primary group-hover:text-primary transition-colors">{obs.code.text}</p>
                                <p className="text-sm text-text-secondary">{formatFhirDate(obs.effectiveDateTime)}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="font-bold">{obs.valueQuantity?.value} <span className="text-sm font-normal text-text-secondary">{obs.valueQuantity?.unit}</span></p>
                                    <p className="text-xs text-text-secondary">Normal Range</p>
                                </div>
                                <ChevronRight size={20} className="text-text-secondary group-hover:text-primary" />
                            </div>
                        </div>
                    );
                })}
            </Section>

            <Section title="Medications" icon={Pill} count={meds.length}>
                {meds.map(entry => {
                    const med = entry.resource as MedicationRequest;
                    return (
                        <div key={med.id} className="card flex items-center justify-between p-4">
                            <div>
                                <p className="font-bold text-text-primary">{med.medicationCodeableConcept.text}</p>
                                <p className="text-sm text-text-secondary">{med.dosageInstruction?.[0]?.text}</p>
                            </div>
                            <div className="text-right">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                                    Active
                                </span>
                            </div>
                        </div>
                    );
                })}
            </Section>

            <Section title="Conditions" icon={Activity} count={conditions.length}>
                {conditions.map(entry => {
                    const cond = entry.resource as Condition;
                    return (
                        <div key={cond.id} className="card flex items-center justify-between p-4">
                            <div>
                                <p className="font-bold text-text-primary">{cond.code.text}</p>
                                <p className="text-sm text-text-secondary">Onset: {formatFhirDate(cond.onsetDateTime || cond.recordedDate)}</p>
                            </div>
                            <div className="text-right">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning">
                                    Active
                                </span>
                            </div>
                        </div>
                    );
                })}
            </Section>
        </div>
    );
};
