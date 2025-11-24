'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Filter,
  Table2,
  LayoutGrid,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export default function ApplicantFilters({
  searchQuery,
  setSearchQuery,
  selectedProvinces,
  setSelectedProvinces,
  selectedSectors,
  setSelectedSectors,
  selectedCities,
  setSelectedCities,
  womenInTechFilter,
  setWomenInTechFilter,
  uniqueProvinces,
  uniqueSectors,
  uniqueCities,
  resetFilters,
  viewMode,
  setViewMode,
  exportToCSV,
  exportToJSON,
  itemsPerPage,
  setItemsPerPage,
  setCurrentPage
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [provinceDropdownOpen, setProvinceDropdownOpen] = useState(false);
  const [sectorDropdownOpen, setSectorDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  
  // Search within dropdowns
  const [provinceSearch, setProvinceSearch] = useState('');
  const [sectorSearch, setSectorSearch] = useState('');
  const [citySearch, setCitySearch] = useState('');
  
  const provinceRef = useRef(null);
  const sectorRef = useRef(null);
  const cityRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [dropdownPositions, setDropdownPositions] = useState({
    province: { top: 0, left: 0, width: 0 },
    sector: { top: 0, left: 0, width: 0 },
    city: { top: 0, left: 0, width: 0 }
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Update dropdown positions when they open
  useEffect(() => {
    if (provinceDropdownOpen && provinceRef.current) {
      const rect = provinceRef.current.getBoundingClientRect();
      setDropdownPositions(prev => ({
        ...prev,
        province: {
          top: rect.bottom + 8,
          left: rect.left,
          width: rect.width
        }
      }));
    }
  }, [provinceDropdownOpen]);

  useEffect(() => {
    if (sectorDropdownOpen && sectorRef.current) {
      const rect = sectorRef.current.getBoundingClientRect();
      setDropdownPositions(prev => ({
        ...prev,
        sector: {
          top: rect.bottom + 8,
          left: rect.left,
          width: rect.width
        }
      }));
    }
  }, [sectorDropdownOpen]);

  useEffect(() => {
    if (cityDropdownOpen && cityRef.current) {
      const rect = cityRef.current.getBoundingClientRect();
      setDropdownPositions(prev => ({
        ...prev,
        city: {
          top: rect.bottom + 8,
          left: rect.left,
          width: rect.width
        }
      }));
    }
  }, [cityDropdownOpen]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedElement = event.target;
      
      // Check if click is inside any dropdown portal by checking for the dropdown container
      const isInsideProvinceDropdown = clickedElement.closest('[data-dropdown="province"]');
      const isInsideSectorDropdown = clickedElement.closest('[data-dropdown="sector"]');
      const isInsideCityDropdown = clickedElement.closest('[data-dropdown="city"]');
      
      if (provinceDropdownOpen) {
        const isInsideButton = provinceRef.current?.contains(clickedElement);
        if (!isInsideButton && !isInsideProvinceDropdown) {
          setProvinceDropdownOpen(false);
          setProvinceSearch('');
        }
      }
      
      if (sectorDropdownOpen) {
        const isInsideButton = sectorRef.current?.contains(clickedElement);
        if (!isInsideButton && !isInsideSectorDropdown) {
          setSectorDropdownOpen(false);
          setSectorSearch('');
        }
      }
      
      if (cityDropdownOpen) {
        const isInsideButton = cityRef.current?.contains(clickedElement);
        if (!isInsideButton && !isInsideCityDropdown) {
          setCityDropdownOpen(false);
          setCitySearch('');
        }
      }
    };

    if (provinceDropdownOpen || sectorDropdownOpen || cityDropdownOpen) {
      // Use a small delay to allow click events to complete
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [provinceDropdownOpen, sectorDropdownOpen, cityDropdownOpen]);

  // Reset search when dropdown closes
  useEffect(() => {
    if (!provinceDropdownOpen) setProvinceSearch('');
  }, [provinceDropdownOpen]);

  useEffect(() => {
    if (!sectorDropdownOpen) setSectorSearch('');
  }, [sectorDropdownOpen]);

  useEffect(() => {
    if (!cityDropdownOpen) setCitySearch('');
  }, [cityDropdownOpen]);

  const toggleProvince = (province) => {
    setSelectedProvinces(prev =>
      prev.includes(province)
        ? prev.filter(p => p !== province)
        : [...prev, province]
    );
  };

  const toggleSector = (sector) => {
    setSelectedSectors(prev =>
      prev.includes(sector)
        ? prev.filter(s => s !== sector)
        : [...prev, sector]
    );
  };

  const toggleCity = (city) => {
    setSelectedCities(prev =>
      prev.includes(city)
        ? prev.filter(c => c !== city)
        : [...prev, city]
    );
  };

  const hasActiveFilters = selectedProvinces.length > 0 || 
    selectedSectors.length > 0 || 
    selectedCities.length > 0 || 
    womenInTechFilter !== 'all' || 
    searchQuery !== '';

  // Filter dropdown options based on search
  const filteredProvinces = uniqueProvinces.filter(province =>
    province.toLowerCase().includes(provinceSearch.toLowerCase())
  );
  
  const filteredSectors = uniqueSectors.filter(sector =>
    sector.toLowerCase().includes(sectorSearch.toLowerCase())
  );
  
  const filteredCities = uniqueCities.filter(city =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );

  return (
    <div className="mb-8 space-y-4">
      {/* Top Bar: Search, View Toggle, Export */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by team lead name or project name..."
            className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-1">
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg transition-all ${
              viewMode === 'table'
                ? 'bg-blue-600 text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Table2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`px-4 py-2 rounded-lg transition-all ${
              viewMode === 'card'
                ? 'bg-blue-600 text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl text-white transition-all flex items-center gap-2"
          >
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="px-2 py-0.5 bg-blue-600 rounded-full text-xs ml-1">
                Active
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 overflow-visible"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative">
              {/* Sector Filter */}
              <div className="relative z-10" ref={sectorRef}>
                <label className="block text-white/80 text-sm mb-2">Project Sector</label>
                <div className="relative">
                  <button
                    onClick={() => setSectorDropdownOpen(!sectorDropdownOpen)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-left flex items-center justify-between"
                  >
                    <span className="truncate">
                      {selectedSectors.length === 0
                        ? 'All Sectors'
                        : `${selectedSectors.length} selected`}
                    </span>
                    {sectorDropdownOpen ? (
                      <ChevronUp className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 flex-shrink-0" />
                    )}
                  </button>
                  {mounted && createPortal(
                    <AnimatePresence>
                      {sectorDropdownOpen && (
                        <motion.div
                          data-dropdown="sector"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="fixed z-[9999] bg-white rounded-lg shadow-2xl border border-gray-200 max-h-60 overflow-hidden flex flex-col"
                          style={{
                            top: `${dropdownPositions.sector.top}px`,
                            left: `${dropdownPositions.sector.left}px`,
                            width: `${dropdownPositions.sector.width}px`,
                          }}
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                        >
                          <div className="p-2 border-b border-gray-200" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={sectorSearch}
                              onChange={(e) => setSectorSearch(e.target.value)}
                              placeholder="Search sectors..."
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                              onClick={(e) => e.stopPropagation()}
                              onMouseDown={(e) => e.stopPropagation()}
                            />
                          </div>
                          <div className="overflow-y-auto max-h-48">
                            {filteredSectors.length > 0 ? (
                              filteredSectors.map(sector => (
                                <label
                                  key={sector}
                                  className="flex items-center gap-2 px-4 py-2 hover:bg-blue-50 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedSectors.includes(sector)}
                                    onChange={() => toggleSector(sector)}
                                    className="w-4 h-4 text-blue-600 rounded"
                                  />
                                  <span className="text-gray-900 text-sm">{sector}</span>
                                </label>
                              ))
                            ) : (
                              <div className="px-4 py-2 text-gray-500 text-sm">No sectors found</div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>,
                    document.body
                  )}
                </div>
              </div>

              {/* City Filter */}
              <div className="relative z-10" ref={cityRef}>
                <label className="block text-white/80 text-sm mb-2">City</label>
                <div className="relative">
                  <button
                    onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-left flex items-center justify-between"
                  >
                    <span className="truncate">
                      {selectedCities.length === 0
                        ? 'All Cities'
                        : `${selectedCities.length} selected`}
                    </span>
                    {cityDropdownOpen ? (
                      <ChevronUp className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 flex-shrink-0" />
                    )}
                  </button>
                  {mounted && createPortal(
                    <AnimatePresence>
                      {cityDropdownOpen && (
                        <motion.div
                          data-dropdown="city"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="fixed z-[9999] bg-white rounded-lg shadow-2xl border border-gray-200 max-h-60 overflow-hidden flex flex-col"
                          style={{
                            top: `${dropdownPositions.city.top}px`,
                            left: `${dropdownPositions.city.left}px`,
                            width: `${dropdownPositions.city.width}px`,
                          }}
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                        >
                          <div className="p-2 border-b border-gray-200" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={citySearch}
                              onChange={(e) => setCitySearch(e.target.value)}
                              placeholder="Search cities..."
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900"
                              onClick={(e) => e.stopPropagation()}
                              onMouseDown={(e) => e.stopPropagation()}
                            />
                          </div>
                          <div className="overflow-y-auto max-h-48">
                            {filteredCities.length > 0 ? (
                              filteredCities.map(city => (
                                <label
                                  key={city}
                                  className="flex items-center gap-2 px-4 py-2 hover:bg-green-50 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedCities.includes(city)}
                                    onChange={() => toggleCity(city)}
                                    className="w-4 h-4 text-green-600 rounded"
                                  />
                                  <span className="text-gray-900 text-sm">{city}</span>
                                </label>
                              ))
                            ) : (
                              <div className="px-4 py-2 text-gray-500 text-sm">No cities found</div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>,
                    document.body
                  )}
                </div>
              </div>

              {/* Women In Tech Filter */}
              <div>
                <label className="block text-white/80 text-sm mb-2">Women In Tech</label>
                <select
                  value={womenInTechFilter}
                  onChange={(e) => setWomenInTechFilter(e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-400 [&>option]:text-gray-900 [&>option]:bg-white"
                >
                  <option value="all">All</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>

            {/* Items Per Page & Reset */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-white/20">
              <div className="flex items-center gap-2">
                <label className="text-white/80 text-sm">Items per page:</label>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-400 [&>option]:text-gray-900 [&>option]:bg-white"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-white transition-all flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Reset Filters
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

