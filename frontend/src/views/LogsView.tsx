import { useEffect, useState } from 'react';
import { GetLogs } from '../../wailsjs/go/service/LogService';
import { GetDatabases } from '../../wailsjs/go/service/DatabaseService';
import { EventsOn, EventsOff } from '../../wailsjs/runtime/runtime';
import { waitForWailsRuntime } from '@/lib/wails';
import { models } from '../../wailsjs/go/models';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

// We will use models.AuditLog directly

export default function LogsView() {
  const [logs, setLogs] = useState<any[]>([]);
  const [dbMap, setDbMap] = useState<Record<number, string>>({});

  useEffect(() => {
    let isSubscribed = true;

    const initLogs = async () => {
      const isReady = await waitForWailsRuntime();
      if (!isReady) {
        console.warn("Wails runtime not available. Skip initLogs.");
        return;
      }
      try {
        const dbs = await GetDatabases();
        if (isSubscribed && dbs) {
          const map: Record<number, string> = {};
          dbs.forEach((db: any) => {
            map[db.ID] = db.Name;
          });
          setDbMap(map);
        }

        const initialLogs = await GetLogs(100, 0);
        if (isSubscribed) {
          setLogs(initialLogs || []);
        }

        EventsOn("NewAuditLog", (newLog: models.AuditLog) => {
          setLogs(prev => {
            const updated = [newLog, ...prev];
            return updated.length > 100 ? updated.slice(0, 100) : updated;
          });
        });
      } catch (err) {
        console.error('Failed to init logs:', err);
      }
    };

    initLogs();

    return () => {
      isSubscribed = false;
      // Also wait for runtime before calling EventsOff just in case
      waitForWailsRuntime().then(ready => {
        if (ready) {
          EventsOff("NewAuditLog");
        }
      });
    };
  }, []);

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto">
      <div className="mb-6 shrink-0">
        <h2 className="text-3xl font-bold tracking-tight">Audit Logs</h2>
        <p className="text-muted-foreground mt-1">Real-time SQL query interception logs.</p>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex flex-col relative">
        <div className="overflow-auto absolute inset-0">
          <Table>
            <TableHeader className="bg-slate-900/50 sticky top-0 z-10 backdrop-blur">
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="w-[160px] text-slate-400">Time</TableHead>
                <TableHead className="w-[120px] text-slate-400">Database</TableHead>
                <TableHead className="w-[120px] text-slate-400">DB User</TableHead>
                <TableHead className="w-[140px] text-slate-400">Client IP</TableHead>
                <TableHead className="text-slate-400">Query</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow className="border-slate-800 hover:bg-slate-900/50">
                  <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                    No query logs intercepted yet.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log, index) => (
                  <TableRow key={index} className="border-slate-800 hover:bg-slate-800/50">
                    <TableCell className="font-mono text-xs text-slate-400">
                      {log.CreatedAt ? (() => {
                        const d = new Date(log.CreatedAt);
                        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
                      })() : ''}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20" title={`ID: ${log.DatabaseID}`}>
                        {dbMap[log.DatabaseID] || `DB #${log.DatabaseID}`}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm text-amber-400">{log.DBUser || 'unknown'}</TableCell>
                    <TableCell className="font-mono text-sm text-slate-300">{log.ClientIP}</TableCell>
                    <TableCell className="font-mono text-sm text-green-400 whitespace-pre-wrap break-all">
                      {log.Query}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
