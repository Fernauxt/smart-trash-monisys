import React from 'react';
import { MapPin, Trash2, Users, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

const UnitCard = ({ data, isSelected, onClick }) => {
  const getStatusColor = (percent) => {
    if (percent >= 90) return { bg: 'bg-rose-500', text: 'text-rose-600', border: 'border-rose-200', soft: 'bg-rose-50' };
    if (percent >= 50) return { bg: 'bg-amber-400', text: 'text-amber-600', border: 'border-amber-200', soft: 'bg-amber-50' };
    return { bg: 'bg-emerald-500', text: 'text-emerald-600', border: 'border-emerald-200', soft: 'bg-emerald-50' };
  };

  const colors = getStatusColor(data.percent);
  const isFull = data.percent >= 90;

  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl p-5 cursor-pointer transition-all duration-300
        border hover:shadow-lg
        ${isSelected
          ? 'bg-blue-50 border-blue-400 shadow-blue-100 ring-2 ring-blue-400 ring-offset-2 scale-[1.02]'
          : 'bg-white border-gray-100 shadow-sm hover:-translate-y-1'
        }
      `}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
            Unit {data.id}
          </h3>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <MapPin size={14} className="mr-1" />
            {data.location}
          </div>
        </div>
        <div className="text-right">
          <span className={`text-2xl font-black ${colors.text}`}>
            {data.percent}%
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-4 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${colors.bg}`}
          style={{ width: `${data.percent}%` }}
        ></div>
      </div>

      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-6 ${colors.soft} ${colors.text} border ${colors.border}`}>
        {isFull ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
        {isFull ? "PENUH! Segera Angkut" : "Status: Tersedia"}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100">
          <div className="bg-white p-1.5 rounded-md shadow-sm text-blue-500">
            <Trash2 size={16} />
          </div>
          <div>
            <div className="text-[10px] text-gray-400 uppercase font-bold">Buka Tutup</div>
            <div className="text-sm font-bold text-gray-700">{data.lidCount}x</div>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100">
          <div className="bg-white p-1.5 rounded-md shadow-sm text-purple-500">
            <Users size={16} />
          </div>
          <div>
            <div className="text-[10px] text-gray-400 uppercase font-bold">Pengunjung</div>
            <div className="text-sm font-bold text-gray-700">{data.userCount}x</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>Update: {data.lastUpdate}</span>
        </div>
        {isSelected && <span className="text-blue-600 font-semibold animate-pulse">Sedang Dianalisis...</span>}
      </div>

    </div>
  );
};

export default UnitCard;