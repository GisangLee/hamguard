import { useEffect, useState } from 'react';
import { GetDatabases, GetRunningProxies, StartProxy, StopProxy, DeleteDatabase, DeleteDatabases } from '../../wailsjs/go/service/DatabaseService';
import { waitForWailsRuntime } from '@/lib/wails';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Square, Trash2 } from 'lucide-react';
import AddDatabaseModal from '@/components/AddDatabaseModal';

export default function DatabasesView() {
  const [databases, setDatabases] = useState<any[]>([]);
  const [runningProxies, setRunningProxies] = useState<Record<number, boolean>>({});
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const loadDatabases = async () => {
    const isReady = await waitForWailsRuntime();
    if (!isReady) {
      console.warn("Wails runtime not available. Skip loadDatabases.");
      return;
    }
    try {
      const dbList = await GetDatabases();
      setDatabases(dbList || []);
    } catch (err) {
      console.error('GetDatabases error:', err);
    }
  };

  useEffect(() => {
    const init = async () => {
      await loadDatabases();
      // Restore proxy running state from backend after tab remount
      const isReady = await waitForWailsRuntime();
      if (isReady) {
        try {
          const runningIds: number[] = await GetRunningProxies();
          const stateMap: Record<number, boolean> = {};
          (runningIds || []).forEach(id => { stateMap[id] = true; });
          setRunningProxies(stateMap);
        } catch (err) {
          console.error('GetRunningProxies error:', err);
        }
      }
    };
    init();
  }, []);

  const handleStart = async (id: number) => {
    const isReady = await waitForWailsRuntime();
    if (!isReady) return;
    try {
      await StartProxy(id);
      setRunningProxies(prev => ({ ...prev, [id]: true }));
    } catch (err) {
      alert('Failed to start proxy: ' + err);
    }
  };

  const handleStop = async (id: number) => {
    const isReady = await waitForWailsRuntime();
    if (!isReady) return;
    try {
      await StopProxy(id);
      setRunningProxies(prev => ({ ...prev, [id]: false }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSingle = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this database?")) return;
    const isReady = await waitForWailsRuntime();
    if (!isReady) return;
    try {
      await DeleteDatabase(id);
      setSelectedIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      loadDatabases();
    } catch (err) {
      alert('Failed to delete database: ' + err);
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.size} database(s)?`)) return;
    const isReady = await waitForWailsRuntime();
    if (!isReady) return;
    try {
      await DeleteDatabases(Array.from(selectedIds));
      setSelectedIds(new Set());
      loadDatabases();
    } catch (err) {
      alert('Failed to delete databases: ' + err);
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Databases</h2>
          <p className="text-muted-foreground mt-1">Manage target databases and their proxy listeners.</p>
        </div>
        <div className="flex gap-2">
          {selectedIds.size > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash2 className="w-4 h-4 mr-2" /> Delete Selected ({selectedIds.size})
            </Button>
          )}
          <AddDatabaseModal onAddSuccess={loadDatabases} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {databases.map((db) => {
          const isRunning = runningProxies[db.ID] || false;
          return (
            <Card key={db.ID} className="bg-slate-900 border-slate-800 flex flex-col">
              <CardHeader className="pb-4 relative">
                <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                  <Badge variant={isRunning ? "default" : "secondary"} className={isRunning ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}>
                    {isRunning ? "Running" : "Stopped"}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-950/50" onClick={() => handleDeleteSingle(db.ID)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex justify-between items-start pr-20">
                  <div className="flex gap-3 items-start">
                    <input 
                      type="checkbox" 
                      className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500 cursor-pointer" 
                      checked={selectedIds.has(db.ID)}
                      onChange={() => toggleSelection(db.ID)}
                    />
                    <div>
                      <CardTitle className="text-xl text-slate-100">{db.Name}</CardTitle>
                      <CardDescription className="text-slate-400">{db.Type || 'MySQL'}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end">
                <div className="text-sm text-slate-300 space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target</span>
                    <span className="font-mono">{db.Host}:{db.Port}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Proxy Port</span>
                    <span className="font-mono text-blue-400">{db.ProxyPort}</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-auto">
                  {!isRunning ? (
                    <Button onClick={() => handleStart(db.ID)} className="w-full bg-blue-600 hover:bg-blue-700">
                      <Play className="w-4 h-4 mr-2" /> Start Proxy
                    </Button>
                  ) : (
                    <Button onClick={() => handleStop(db.ID)} variant="destructive" className="w-full">
                      <Square className="w-4 h-4 mr-2" /> Stop Proxy
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {databases.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-lg">
            No databases configured. Add one to get started.
          </div>
        )}
      </div>
    </div>
  );
}
