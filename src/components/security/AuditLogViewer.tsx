import React, { useState } from 'react';
import { Eye, ShieldCheck, Trash2, Download, Search } from 'lucide-react';
import { PHIAuditEntry } from '../../types';
import { AuditLogStore } from '../../security/auditLogStore';

export const AuditLogViewer: React.FC = () => {
  const [logs, setLogs] = useState<PHIAuditEntry[]>(AuditLogStore.getLogs());
  const [search, setSearch] = useState('');
  const [actorFilter, setActorFilter] = useState('all');

  const filteredLogs = logs.filter((log) => {
    const matchesActor = actorFilter === 'all' || log.actor === actorFilter;
    const matchesSearch = log.action.toLowerCase().includes(search.toLowerCase()) ||
                          log.details.toLowerCase().includes(search.toLowerCase());
    return matchesActor && matchesSearch;
  });

  const clearAllAuditLogs = () => {
    AuditLogStore.clearLogs();
    setLogs([]);
  };

  const exportAuditCSV = () => {
    const csvRows = ['ID,Timestamp,Actor,Action,Data Category,Details'];
    logs.forEach((l) => {
      csvRows.push(`"${l.id}","${l.timestamp}","${l.actor}","${l.action}","${l.dataCategory}","${l.details}"`);
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AegisRecovery_PHI_Audit_Log_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div id="audit-log-viewer-container" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div id="audit-header-row" className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <span id="audit-sanitized-tag" className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Automated PHI Redaction Active
          </span>
          <h2 id="audit-heading" className="text-xl font-extrabold text-slate-900 mt-1 flex items-center gap-2">
            <Eye className="w-6 h-6 text-indigo-600" />
            &quot;Who Accessed Your Data&quot; Transparency Log
          </h2>
        </div>

        <div id="audit-action-btns" className="flex items-center gap-2">
          <button
            id="export-audit-csv-btn"
            onClick={exportAuditCSV}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Export Audit Ledger
          </button>
          <button
            id="clear-audit-logs-btn"
            onClick={clearAllAuditLogs}
            className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Audit Logs
          </button>
        </div>
      </div>

      {/* Filters */}
      <div id="audit-filters-bar" className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div id="audit-actor-tabs" className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {['all', 'patient', 'caregiver', 'ai_guardrail', 'system_purge'].map((act) => (
            <button
              id={`actor-tab-${act}`}
              key={act}
              onClick={() => setActorFilter(act)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                actorFilter === act ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {act.toUpperCase()}
            </button>
          ))}
        </div>

        <div id="audit-search-wrapper" className="relative w-full sm:w-60">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="audit-search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search audit records..."
            className="w-full pl-8 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Log Table */}
      <div id="audit-table-wrapper" className="overflow-x-auto border border-slate-200 rounded-2xl">
        <table id="audit-log-table" className="w-full text-left text-xs">
          <thead id="audit-table-head" className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
            <tr>
              <th id="th-time" className="p-3">Timestamp</th>
              <th id="th-actor" className="p-3">Actor</th>
              <th id="th-action" className="p-3">Action</th>
              <th id="th-category" className="p-3">Category</th>
              <th id="th-details" className="p-3">Details (Sanitized)</th>
            </tr>
          </thead>
          <tbody id="audit-table-body" className="divide-y divide-slate-100">
            {filteredLogs.length === 0 ? (
              <tr id="tr-empty-audit">
                <td colSpan={5} className="p-6 text-center text-slate-400 italic">No audit records found matching query.</td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr id={`audit-row-${log.id}`} key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td id={`td-time-${log.id}`} className="p-3 font-mono text-slate-500 whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                  <td id={`td-actor-${log.id}`} className="p-3">
                    <span id={`span-actor-${log.id}`} className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      log.actor === 'patient' ? 'bg-indigo-100 text-indigo-800' :
                      log.actor === 'caregiver' ? 'bg-purple-100 text-purple-800' :
                      log.actor === 'ai_guardrail' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {log.actor}
                    </span>
                  </td>
                  <td id={`td-action-${log.id}`} className="p-3 font-bold text-slate-900">{log.action}</td>
                  <td id={`td-category-${log.id}`} className="p-3 text-slate-500 font-mono text-[11px]">{log.dataCategory}</td>
                  <td id={`td-details-${log.id}`} className="p-3 text-slate-600 font-medium max-w-xs truncate" title={log.details}>{log.details}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
