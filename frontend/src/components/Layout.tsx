import React from 'react';
import { Database, ScrollText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-50 font-sans">
      <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="text-blue-500">Ham</span>Guard
          </h1>
          <p className="text-xs text-slate-400 mt-1">DB Access Control Proxy</p>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button
            onClick={() => setActiveTab('databases')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              activeTab === 'databases' ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
            )}
          >
            <Database className="w-4 h-4" />
            Databases
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              activeTab === 'logs' ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
            )}
          >
            <ScrollText className="w-4 h-4" />
            Audit Logs
          </button>
        </nav>
      </aside>
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-950">
        {children}
      </main>
    </div>
  );
}
