import React from 'react';
import { Activity, Heart, Scale, Sparkles, Pill, AlertCircle } from 'lucide-react';
import { VitalsCard } from './VitalsCard';
import type { Patient, Observation, Condition, MedicationRequest } from '../lib/types';
import { formatFhirDate, getBloodPressure } from '../lib/fhirUtils';

interface DashboardProps {
    patient?: Patient;
    observations: Observation[];
    conditions: Condition[];
    medications: MedicationRequest[];
}

export const Dashboard: React.FC<DashboardProps> = ({ patient, observations, conditions, medications }) => {
    // Extract latest vitals
    const heartRateObs = observations.find(o => o.code.coding.some(c => c.code === '8867-4'));
    const bpObs = observations.find(o => o.code.coding.some(c => c.code === '85354-9'));
    const weightObs = observations.find(o => o.code.coding.some(c => c.code === '29463-7')); // Assuming weight code

    const bp = bpObs ? getBloodPressure(bpObs) : null;
    const bpString = bp ? `${bp.systolic}/${bp.diastolic}` : 'N/A';

    return (
        <div className="space-y-8">
            {/* Greeting Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary">
                        Good Morning, {patient?.name?.[0].given[0]}
                    </h1>
                    <p className="text-text-secondary mt-1">
                        Here's your health summary for today.
                    </p>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-primary shadow-sm">
                        <Sparkles size={16} className="mr-2" />
                        Ask AI Assistant
                    </button>
                </div>
            </div>

            {/* AI Insight Banner */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={100} />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-primary font-bold mb-2">
                        <Sparkles size={18} />
                        <span>Latest Insight</span>
                    </div>
                    <p className="text-text-primary font-medium text-lg">
                        Your blood pressure has improved by 5% over the last month.
                    </p>
                    <p className="text-text-secondary mt-1 max-w-2xl">
                        Great job sticking to your medication schedule. The Lisinopril seems to be effective.
                        Keep maintaining your current activity levels.
                    </p>
                </div>
            </div>

            {/* Vitals Grid */}
            <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Activity size={20} className="text-primary" />
                    Vitals at a Glance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <VitalsCard
                        title="Blood Pressure"
                        value={bpString}
                        unit="mmHg"
                        trend="down"
                        trendValue="3%"
                        status="normal"
                        date={formatFhirDate(bpObs?.effectiveDateTime)}
                        icon={Heart}
                    />
                    <VitalsCard
                        title="Heart Rate"
                        value={heartRateObs?.valueQuantity?.value || 'N/A'}
                        unit={heartRateObs?.valueQuantity?.unit || 'bpm'}
                        trend="stable"
                        trendValue="0%"
                        status="normal"
                        date={formatFhirDate(heartRateObs?.effectiveDateTime)}
                        icon={Activity}
                    />
                    <VitalsCard
                        title="Weight"
                        value={weightObs?.valueQuantity?.value || '165'} // Mock fallback
                        unit="lbs"
                        trend="stable"
                        trendValue="0.5 lbs"
                        status="normal"
                        date={formatFhirDate(weightObs?.effectiveDateTime) || 'Oct 15, 2023'}
                        icon={Scale}
                    />
                </div>
            </div>

            {/* Two Column Layout: Active Conditions & Meds */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Active Conditions */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <AlertCircle size={20} className="text-warning" />
                            Active Conditions
                        </h2>
                        <button className="text-sm text-primary font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {conditions.slice(0, 3).map(cond => (
                            <div key={cond.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-background transition-colors border border-transparent hover:border-border">
                                <div className="mt-1 w-2 h-2 rounded-full bg-warning shrink-0" />
                                <div>
                                    <p className="font-medium text-text-primary">{cond.code.text}</p>
                                    <p className="text-xs text-text-secondary">Diagnosed {formatFhirDate(cond.onsetDateTime || cond.recordedDate)}</p>
                                </div>
                            </div>
                        ))}
                        {conditions.length === 0 && <p className="text-text-secondary">No active conditions.</p>}
                    </div>
                </div>

                {/* Current Medications */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <Pill size={20} className="text-secondary" />
                            Current Medications
                        </h2>
                        <button className="text-sm text-primary font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {medications.slice(0, 3).map(med => (
                            <div key={med.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-background transition-colors border border-transparent hover:border-border">
                                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                                    <Pill size={18} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-text-primary truncate">{med.medicationCodeableConcept.text}</p>
                                    <p className="text-xs text-text-secondary truncate">{med.dosageInstruction?.[0]?.text}</p>
                                </div>
                                <div className="text-xs font-medium px-2 py-1 bg-secondary/10 text-secondary rounded-full">
                                    Active
                                </div>
                            </div>
                        ))}
                        {medications.length === 0 && <p className="text-text-secondary">No active medications.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};
