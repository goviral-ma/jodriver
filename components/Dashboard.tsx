import React, { useState, useEffect } from 'react';
import { MOCK_DRIVERS } from '../constants';
import { Driver } from '../types';
import DriverCard from './DriverCard';
import { Search, Filter, Sparkles, Loader2, X, Car, CarFront, Gem } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSmartRecommendation } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [onlyPro, setOnlyPro] = useState(false);
  const [onlyLuxury, setOnlyLuxury] = useState(false);
  const [needCar, setNeedCar] = useState(false); // Toggle: false = driver only, true = driver + car

  const [filteredDrivers, setFilteredDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiSearch, setShowAiSearch] = useState(false);
  
  const { t, isRTL } = useLanguage();

  // Standard filtering
  useEffect(() => {
    if (!showAiSearch) { // Only run standard filter if not in AI mode
      const lowerTerm = searchTerm.toLowerCase();
      const results = MOCK_DRIVERS.filter(driver => {
        const matchesName = (driver.firstName + ' ' + driver.lastName).toLowerCase().includes(lowerTerm);
        const matchesRating = driver.rating >= minRating;
        const matchesPro = onlyPro ? driver.isPro : true;
        const matchesLuxury = onlyLuxury ? driver.isLuxury : true;
        // Logic: if I need a car (needCar=true), driver must have car (driver.hasCar=true)
        // If I have my own car (needCar=false), I want a driver who is willing to drive my car (usually all, but let's assume all drivers can drive your car. 
        // Some drivers WITH cars might only want to drive their own car? Let's assume for this logic, if needCar is true, hasCar must be true.)
        const matchesCarNeeds = needCar ? driver.hasCar : true; 

        return matchesName && matchesRating && matchesPro && matchesLuxury && matchesCarNeeds;
      });
      setFilteredDrivers(results);
    }
  }, [searchTerm, minRating, onlyPro, onlyLuxury, needCar, showAiSearch]);

  const handleAiSearch = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsAiSearching(true);
    try {
      // Use Gemini to get IDs
      const recommendedIds = await getSmartRecommendation(aiPrompt, MOCK_DRIVERS);
      
      if (recommendedIds.length > 0) {
        // Filter drivers based on returned IDs and preserve order
        const aiResults = recommendedIds
          .map(id => MOCK_DRIVERS.find(d => d.id === id))
          .filter((d): d is Driver => !!d);
        setFilteredDrivers(aiResults);
      } else {
        // Fallback if AI fails or returns nothing
        setFilteredDrivers([]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiSearching(false);
    }
  };

  const clearAiSearch = () => {
    setShowAiSearch(false);
    setAiPrompt('');
    setFilteredDrivers(MOCK_DRIVERS);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{t('dash.title')}</h1>
            <p className="text-slate-500 mt-1">{t('dash.subtitle')}</p>
          </div>
          
          <button 
            onClick={() => setShowAiSearch(!showAiSearch)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${showAiSearch ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'} border border-slate-200 shadow-sm`}
          >
            <Sparkles size={18} />
            <span className="font-medium">{t('dash.search.ai')}</span>
          </button>
        </motion.div>

        {/* Search & Filter Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-8 sticky top-24 z-30"
        >
          <AnimatePresence mode="wait">
            {showAiSearch ? (
              <motion.div 
                key="ai-search"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col md:flex-row gap-4 w-full"
              >
                <div className="relative flex-1">
                  <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Sparkles className="h-5 w-5 text-indigo-500" />
                  </div>
                  <input
                    type="text"
                    placeholder="Describe what you need (e.g., 'Luxury driver with a Mercedes')"
                    className={`block w-full ${isRTL ? 'pr-10 pl-3' : 'pl-10 pr-3'} py-3 border border-indigo-200 rounded-xl leading-5 bg-indigo-50 placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all`}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                  />
                </div>
                <div className="flex gap-2">
                   <button 
                    onClick={handleAiSearch}
                    disabled={isAiSearching}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center min-w-[100px]"
                  >
                    {isAiSearching ? <Loader2 className="animate-spin" /> : 'Find Match'}
                  </button>
                  <button 
                    onClick={clearAiSearch}
                    className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="std-search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col xl:flex-row gap-4 items-center"
              >
                {/* Search Input */}
                <div className="relative flex-1 w-full">
                  <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Search className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    placeholder={t('dash.search')}
                    className={`block w-full ${isRTL ? 'pr-10 pl-3' : 'pl-10 pr-3'} py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-jo-accent focus:border-jo-accent sm:text-sm transition-all`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Filters */}
                <div className="flex gap-4 w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 no-scrollbar items-center">
                  
                  {/* Mode Switcher: My Car vs Need Car */}
                  <div className="flex bg-slate-100 p-1 rounded-xl whitespace-nowrap">
                    <button 
                       onClick={() => setNeedCar(false)}
                       className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${!needCar ? 'bg-white shadow-sm text-jo-primary' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      <CarFront size={16} />
                      {t('dash.mode.driverOnly')}
                    </button>
                    <button 
                       onClick={() => setNeedCar(true)}
                       className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${needCar ? 'bg-white shadow-sm text-jo-primary' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      <Car size={16} />
                      {t('dash.mode.driverCar')}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl whitespace-nowrap">
                    <Filter size={16} className="text-slate-500" />
                    <span className="text-sm font-medium text-slate-600">{t('dash.filter.rating')}</span>
                    <select 
                      className="bg-transparent border-none text-sm font-semibold text-slate-800 focus:ring-0 cursor-pointer outline-none"
                      value={minRating}
                      onChange={(e) => setMinRating(Number(e.target.value))}
                    >
                      <option value="0">All</option>
                      <option value="4">4+ Stars</option>
                      <option value="4.5">4.5+ Stars</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap select-none">
                    <input 
                      type="checkbox" 
                      checked={onlyLuxury}
                      onChange={(e) => setOnlyLuxury(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500 border-gray-300 accent-amber-500"
                    />
                    <Gem size={16} className={onlyLuxury ? "text-amber-500" : "text-slate-400"} />
                    <span className={`text-sm font-medium ${onlyLuxury ? "text-amber-600 font-bold" : "text-slate-600"}`}>{t('dash.filter.luxury')}</span>
                  </label>

                  <label className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap select-none">
                    <input 
                      type="checkbox" 
                      checked={onlyPro}
                      onChange={(e) => setOnlyPro(e.target.checked)}
                      className="rounded text-jo-accent focus:ring-jo-accent border-gray-300 accent-jo-accent"
                    />
                    <span className="text-sm font-medium text-slate-600">{t('dash.filter.pro')}</span>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Grid */}
        {filteredDrivers.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredDrivers.map((driver) => (
                <DriverCard 
                  key={driver.id} 
                  driver={driver} 
                  onBook={(id) => alert(`Booking flow for driver ${id} would start here!`)} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-slate-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Search className="text-slate-400 h-10 w-10" />
            </div>
            <h3 className="text-xl font-semibold text-slate-700">No drivers found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search criteria or clear filters.</p>
            {showAiSearch && <button onClick={clearAiSearch} className="mt-4 text-indigo-600 hover:underline">Clear AI Search</button>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;