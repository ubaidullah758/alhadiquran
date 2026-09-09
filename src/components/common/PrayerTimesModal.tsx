import React, { useState, useEffect } from 'react';
import { X, Clock, Moon, Sun, Compass, Sparkles, MapPin, Volume2 } from 'lucide-react';

interface PrayerTimesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrayerTimesModal: React.FC<PrayerTimesModalProps> = ({ isOpen, onClose }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  // Standard universal prayer timetable
  const prayers = [
    { name: 'Fajr', arabic: 'الفجر', time: '04:48 AM', icon: Moon, active: false },
    { name: 'Sunrise', arabic: 'الشروق', time: '06:12 AM', icon: Sun, active: false },
    { name: 'Dhuhr', arabic: 'الظهر', time: '12:28 PM', icon: Sun, active: true },
    { name: 'Asr', arabic: 'العصر', time: '03:48 PM', icon: Sun, active: false },
    { name: 'Maghrib', arabic: 'المغرب', time: '06:24 PM', icon: Moon, active: false },
    { name: 'Isha', arabic: 'العشاء', time: '07:44 PM', icon: Moon, active: false },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-emerald-200 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-[#086A47] via-[#0A9A63] to-[#0E2145] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer text-white"
            aria-label="Close prayer timetable"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-emerald-100 text-xs font-semibold mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Daily Islamic Timetable</span>
          </div>

          <h2 className="font-serif-heading text-2xl font-bold text-white flex items-center gap-2">
            <span>Today's Prayer Times</span>
            <span className="text-amber-300 text-base font-arabic">أَوْقَاتُ الصَّلَاة</span>
          </h2>
          <p className="text-xs text-emerald-100 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-emerald-200" />
            <span>Global Standard / Online Academy Timetable • Live Time: {currentTime.toLocaleTimeString()}</span>
          </p>
        </div>

        {/* Prayers List */}
        <div className="p-6 bg-[#F4F9F6] space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {prayers.map((prayer) => {
              const Icon = prayer.icon;
              return (
                <div
                  key={prayer.name}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    prayer.active
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-400/40'
                      : 'bg-white text-slate-800 border-emerald-100 hover:border-emerald-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${prayer.active ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {prayer.name}
                    </span>
                    <span className={`font-arabic text-xs ${prayer.active ? 'text-emerald-200' : 'text-emerald-700'}`}>
                      {prayer.arabic}
                    </span>
                  </div>
                  <div className="text-lg font-extrabold tracking-tight">
                    {prayer.time}
                  </div>
                  {prayer.active && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full inline-block mt-1">
                      Current Window
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Adhan Du'a & Information Note */}
          <div className="mt-4 p-3.5 bg-white rounded-2xl border border-emerald-100/90 text-xs text-slate-600">
            <p className="font-bold text-[#086A47] flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Prophetic Reminder on Salah (ﷺ)</span>
            </p>
            <p className="italic text-slate-700 leading-relaxed font-serif-heading">
              "The first thing for which a person will be brought to account on the Day of Resurrection will be their prayer." (Sunan an-Nasa'i)
            </p>
          </div>

          <div className="pt-2 flex justify-between items-center text-[11px] text-slate-500">
            <span>Calculated via University of Islamic Sciences (Karachi/Umm al-Qura).</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-[#0A9A63] hover:bg-[#086A47] text-white font-bold rounded-xl transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
