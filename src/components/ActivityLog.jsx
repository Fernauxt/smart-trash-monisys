import React, { useEffect, useState } from 'react';
import { Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ref, query, limitToLast, onValue } from "firebase/database";
import { db } from "../firebaseConfig";

const ActivityLog = ({ unitId }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (!unitId) return;

    const logRef = query(ref(db, `bins/bin_${unitId}/history`), limitToLast(10));

    const unsubscribe = onValue(logRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const sortedLogs = Object.keys(data)
          .map(key => ({
            id: key,
            ...data[key]
          }))
          .sort((a, b) => b.timestamp - a.timestamp);

        setLogs(sortedLogs);
      }
    });

    return () => unsubscribe();
  }, [unitId]);

  const getLogContent = (log) => {
    if (log.capacity >= 90) {
      return {
        icon: <AlertTriangle size={14} className="text-red-500" />,
        msg: `Tong Sampah PENUH (${log.capacity}%)`,
        style: 'text-red-600 font-bold'
      };
    }
    if (log.capacity >= 70) {
      return {
        icon: <Trash2 size={14} className="text-amber-500" />,
        msg: `Kapasitas Hampir Penuh (${log.capacity}%)`,
        style: 'text-amber-600'
      };
    }
    return {
      icon: <CheckCircle2 size={14} className="text-blue-500" />,
      msg: `Update Status: ${log.capacity}% Terisi`,
      style: 'text-gray-600'
    };
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
      <h3 className="font-bold text-gray-800 mb-4">Log Aktivitas Terakhir</h3>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
        {logs.length > 0 ? (
          logs.map((log) => {
            const content = getLogContent(log);
            return (
              <div key={log.id} className="flex items-start gap-3 text-sm border-b border-gray-50 pb-3 last:border-0 animate-fade-in">
                <span className="font-mono text-xs text-gray-400 mt-0.5 whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </span>
                <div className="flex gap-2 items-start">
                  <div className="mt-0.5 bg-gray-50 p-1 rounded">
                    {content.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-medium ${content.style}`}>
                      {content.msg}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Total Buka: {log.lid_count}x | User: {log.user_detected}x
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-gray-400 text-sm py-10">
            Belum ada riwayat aktivitas.
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLog;