import React from 'react';
import { Star, Award, MapPin, Gem, Car } from 'lucide-react';
import { Driver } from '../types';
import { CURRENCY } from '../constants';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

interface DriverCardProps {
  driver: Driver;
  onBook: (driverId: string) => void;
}

const DriverCard: React.FC<DriverCardProps> = ({ driver, onBook }) => {
  const { t } = useLanguage();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border ${driver.isLuxury ? 'border-amber-200' : 'border-slate-100'} flex flex-col`}
    >
      <div className="relative h-48 w-full overflow-hidden group">
        <img 
          src={driver.imageUrl} 
          alt={driver.firstName} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
            {driver.isLuxury && (
            <div className="bg-black/80 backdrop-blur text-amber-400 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md border border-amber-500/30">
                <Gem size={12} />
                LUXURY
            </div>
            )}
            {driver.isPro && (
            <div className="bg-jo-accent text-jo-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                <Award size={12} />
                PRO
            </div>
            )}
        </div>
        {driver.hasCar && (
            <div className="absolute bottom-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                <Car size={12} />
                {t('card.carIncluded')}
            </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-slate-800">{driver.firstName} {driver.lastName.charAt(0)}.</h3>
            <div className="flex items-center text-slate-500 text-sm gap-1">
              <MapPin size={14} />
              {driver.location}
            </div>
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-1 text-amber-500 font-bold">
               <Star size={16} fill="currentColor" />
               {driver.rating}
             </div>
          </div>
        </div>
        
        {driver.hasCar && driver.carModel && (
            <div className="mb-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2">
                <Car size={14} className="text-slate-400" />
                <span className="font-medium">{driver.carModel}</span>
            </div>
        )}

        <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-grow">{driver.bio}</p>

        <div className="mt-auto pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
                <div>
                    <span className="text-slate-400 text-xs uppercase font-semibold">{t('card.rate')}</span>
                    <p className="text-lg font-bold text-jo-primary">{driver.ratePerHour} <span className="text-xs font-normal">{CURRENCY}/hr</span></p>
                </div>
                <button 
                    onClick={() => onBook(driver.id)}
                    className={`${driver.isLuxury ? 'bg-slate-900 hover:bg-black text-amber-400' : 'bg-jo-primary hover:bg-jo-dark text-white'} px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg active:scale-95 flex items-center gap-2`}
                >
                    {t('card.book')}
                </button>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DriverCard;