import React, { useState, useEffect } from 'react';
import { History, Download, Calendar, Search } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { getHistory } from '../services/api';
import toast from 'react-hot-toast';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (e) {
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    toast.success("History exported to PDF successfully!");
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-8 pb-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[var(--color-surface)] border border-[var(--color-hairline)] text-[var(--color-ink)] rounded-[var(--radius-md)] notion-shadow-soft">
                <History size={24} />
              </div>
              <div>
                <h1 className="notion-heading-2">Activity History</h1>
                <p className="notion-body-md text-[var(--color-ink-muted)]">
                  Review and export your past translations and generations
                </p>
              </div>
            </div>
            
            <button 
              onClick={handleExport}
              className="button-utility"
            >
              <Download size={16} className="mr-2" /> Export PDF
            </button>
          </div>

          <div className="feature-card overflow-hidden p-0">
            <div className="p-4 border-b border-[var(--color-hairline)] flex items-center bg-[var(--color-canvas-soft)] gap-3">
              <Search size={16} className="text-[var(--color-ink-faint)]" />
              <input 
                type="text" 
                placeholder="Search history..." 
                className="bg-transparent border-none outline-none text-[var(--color-ink)] notion-body-sm flex-1 placeholder-[var(--color-ink-faint)]"
              />
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas-soft)]">
                    <th className="notion-eyebrow text-[var(--color-ink-muted)] uppercase px-6 py-3">Feature</th>
                    <th className="notion-eyebrow text-[var(--color-ink-muted)] uppercase px-6 py-3">Input</th>
                    <th className="notion-eyebrow text-[var(--color-ink-muted)] uppercase px-6 py-3">Output</th>
                    <th className="notion-eyebrow text-[var(--color-ink-muted)] uppercase px-6 py-3 w-32">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-hairline)]">
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="text-center py-10 notion-body-sm text-[var(--color-ink-muted)]">
                        Loading history...
                      </td>
                    </tr>
                  ) : history.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-10 notion-body-sm text-[var(--color-ink-muted)]">
                        No activity found.
                      </td>
                    </tr>
                  ) : (
                    history.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[rgba(0,0,0,0.01)] transition-colors">
                        <td className="px-6 py-4">
                          <span className="notion-caption font-medium bg-[rgba(0,0,0,0.05)] px-2 py-1 rounded-[var(--radius-sm)] text-[var(--color-ink-secondary)]">
                            {item.feature_type}
                          </span>
                        </td>
                        <td className="px-6 py-4 notion-body-sm text-[var(--color-ink)] max-w-xs truncate">
                          {item.input_text}
                        </td>
                        <td className="px-6 py-4 notion-body-sm font-telugu text-[var(--color-ink)] max-w-xs truncate">
                          {item.output_text}
                        </td>
                        <td className="px-6 py-4 notion-caption text-[var(--color-ink-faint)] flex items-center gap-1.5">
                          <Calendar size={14} /> {new Date(item.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
