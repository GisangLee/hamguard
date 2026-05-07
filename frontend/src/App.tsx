import { useState } from 'react';
import { Layout } from './components/Layout';
import DatabasesView from './views/DatabasesView';
import LogsView from './views/LogsView';

function App() {
  const [activeTab, setActiveTab] = useState('databases');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="flex-1 p-8 overflow-hidden flex flex-col relative">
        {activeTab === 'databases' && <div className="absolute inset-8 overflow-auto"><DatabasesView /></div>}
        {activeTab === 'logs' && <div className="absolute inset-8"><LogsView /></div>}
      </div>
    </Layout>
  );
}

export default App;
