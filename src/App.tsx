import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Timeline } from './components/Timeline';
import { Records } from './components/Records';
import { mockBundle } from './data/mockFhirBundle';
import { getPatient, getObservations, getConditions, getMedications } from './lib/fhirUtils';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'timeline' | 'records'>('dashboard');

  const patient = getPatient(mockBundle);
  const observations = getObservations(mockBundle);
  const conditions = getConditions(mockBundle);
  const medications = getMedications(mockBundle);

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && (
        <Dashboard
          patient={patient}
          observations={observations}
          conditions={conditions}
          medications={medications}
        />
      )}
      {activeTab === 'timeline' && (
        <Timeline bundle={mockBundle} />
      )}
      {activeTab === 'records' && (
        <Records bundle={mockBundle} />
      )}
    </Layout>
  );
}

export default App;
