import React from 'react';
import { Calendar, Stethoscope, Pill, FileText } from 'lucide-react';
import type { Bundle, Condition, MedicationRequest, Observation } from '../lib/types';
import { formatFhirDate } from '../lib/fhirUtils';

interface TimelineProps {
    bundle: Bundle;
}

type TimelineEvent = {
    id: string;
    date: string;
    type: 'Condition' | 'Medication' | 'Observation' | 'Encounter';
    title: string;
    description?: string;
    icon: React.ElementType;
    color: string;
};

export const Timeline: React.FC<TimelineProps> = ({ bundle }) => {
    // Aggregate events
    const events: TimelineEvent[] = [];

    bundle.entry.forEach(entry => {
        const resource = entry.resource;
        if (resource.resourceType === 'Condition') {
            const cond = resource as Condition;
            events.push({
                id: cond.id,
                date: cond.onsetDateTime || cond.recordedDate || '',
                type: 'Condition',
                title: `Diagnosed with ${cond.code.text}`,
                icon: Stethoscope,
                color: 'text-warning',
            });
        } else if (resource.resourceType === 'MedicationRequest') {
            const med = resource as MedicationRequest;
            events.push({
                id: med.id,
                date: med.authoredOn || '',
                type: 'Medication',
                title: `Prescribed ${med.medicationCodeableConcept.text}`,
                description: med.dosageInstruction?.[0]?.text,
                icon: Pill,
                color: 'text-secondary',
            });
        } else if (resource.resourceType === 'Observation') {
            const obs = resource as Observation;
            // Only include major labs/vitals in timeline to avoid clutter
            if (obs.category?.[0]?.coding[0].code === 'laboratory') {
                events.push({
                    id: obs.id,
                    date: obs.effectiveDateTime,
                    type: 'Observation',
                    title: `Lab Result: ${obs.code.text}`,
                    description: obs.valueQuantity ? `${obs.valueQuantity.value} ${obs.valueQuantity.unit}` : undefined,
                    icon: FileText,
                    color: 'text-primary',
                });
            }
        }
    });

    // Sort by date descending
    events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-8">Health Timeline</h1>

            <div className="relative border-l-2 border-border ml-3 space-y-8 pb-8">
                {events.map((event) => (
                    <div key={event.id} className="relative pl-8">
                        {/* Dot on the line */}
                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-surface border-2 border-current ${event.color}`}></div>

                        <div className="card p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3">
                                    <div className={`p-2 rounded-lg bg-background ${event.color}`}>
                                        <event.icon size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-text-primary">{event.title}</p>
                                        {event.description && (
                                            <p className="text-sm text-text-secondary mt-1">{event.description}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="text-xs font-medium text-text-secondary whitespace-nowrap flex items-center gap-1">
                                    <Calendar size={12} />
                                    {formatFhirDate(event.date)}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {events.length === 0 && (
                    <div className="pl-8 text-text-secondary">No recent events found.</div>
                )}
            </div>
        </div>
    );
};
