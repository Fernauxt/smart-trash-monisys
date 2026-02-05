import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { ref, query, limitToLast, onValue } from "firebase/database";
import { db } from "../firebaseConfig";

const HistoryChart = ({ unitId }) => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: []
  });

  useEffect(() => {
    if (!unitId) return;

    const historyRef = query(ref(db, `bins/bin_${unitId}/history`), limitToLast(20));

    const unsubscribe = onValue(historyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const sortedData = Object.keys(data)
          .map(key => ({
            ...data[key],
            timestamp: data[key].timestamp
          }))
          .sort((a, b) => a.timestamp - b.timestamp);

        const labels = sortedData.map(item =>
          new Date(item.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        );
        const capacities = sortedData.map(item => item.capacity);

        setChartData({
          labels: labels,
          datasets: [
            {
              label: 'Kapasitas (%)',
              data: capacities,
              borderColor: '#3b82f6',
              backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
                gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
                return gradient;
              },
              fill: true,
              tension: 0.4,
              pointRadius: 4,
              pointBackgroundColor: '#ffffff',
              pointBorderColor: '#3b82f6',
              pointBorderWidth: 2,
            },
          ],
        });
      }
    });

    return () => unsubscribe();
  }, [unitId]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => `Kapasitas: ${context.raw}%`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: '#f1f5f9' },
        ticks: { stepSize: 20 }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-800">Tren Kapasitas (Realtime)</h3>
        <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-medium">
          20 Data Terakhir
        </span>
      </div>
      <div className="h-64">
        {chartData.labels.length > 0 ? (
          <Line data={chartData} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            Menunggu data history masuk...
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryChart;