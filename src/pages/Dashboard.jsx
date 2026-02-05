import React, { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from "../firebaseConfig";
import Header from '../components/Header';
import UnitCard from '../components/UnitCard';
import HistoryChart from '../components/HistoryChart';
import ActivityLog from '../components/ActivityLog';

const Dashboard = () => {
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const binsRef = ref(db, 'bins');

    const unsubscribe = onValue(binsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const unitList = Object.keys(data).map(key => {
          const raw = data[key].current;
          return {
            id: parseInt(key.replace('bin_', '')),
            location: raw.location,
            percent: raw.capacity,
            status: raw.status,
            lidCount: raw.lid_count,
            userCount: raw.user_detected,
            lastUpdate: new Date(raw.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + " WIB"
          };
        });
        setUnits(unitList);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const selectedUnitData = units.find(u => u.id === selectedUnitId);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
          <p className="text-gray-500">Pantauan real-time status tong sampah.</p>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-400">Sedang memuat data dari satelit... 📡</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {units.map((unit) => (
              <UnitCard
                key={unit.id}
                data={unit}
                isSelected={selectedUnitId === unit.id}
                onClick={() => setSelectedUnitId(unit.id)}
              />
            ))}
          </div>
        )}

        {selectedUnitId && selectedUnitData ? (
          <div className="animate-fade-in-up">
            <div className="mb-4 flex items-center gap-2">
              <h2 className="text-xl font-bold text-gray-800">Analisis Unit {selectedUnitId} - {selectedUnitData.location}</h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">Live Mode</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <HistoryChart unitId={selectedUnitId} />
              </div>
              <div className="lg:col-span-1 h-[380px]">
                <ActivityLog unitId={selectedUnitId} />
              </div>
            </div>
          </div>
        ) : (
          !loading && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 min-h-[400px] flex items-center justify-center text-center">
              <div className="max-w-md">
                 <h3 className="text-lg font-semibold text-gray-800">Belum ada unit dipilih</h3>
                 <p className="text-gray-500 mt-2">Silakan klik salah satu kartu unit di atas.</p>
              </div>
            </div>
          )
        )}
      </main>
    </div>
  );
};

export default Dashboard;