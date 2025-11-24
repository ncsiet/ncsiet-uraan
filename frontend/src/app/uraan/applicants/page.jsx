'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Papa from 'papaparse';
import ApplicantFilters from '@/components/uraan/ApplicantFilters';
import ApplicantTable from '@/components/uraan/ApplicantTable';
import ApplicantCard from '@/components/uraan/ApplicantCard';
import {
  Users,
  Table2,
  LayoutGrid,
  Download,
  FileText,
  TrendingUp,
  MapPin,
  Briefcase,
  UserCheck
} from 'lucide-react';
import Nav from '@/components/generic/Nav';

export default function ApplicantsPage() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Uraan", href: "/uraan" },
    { name: "Applicants", href: "/uraan/applicants" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setShowNav(scrolled);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvinces, setSelectedProvinces] = useState([]);
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [womenInTechFilter, setWomenInTechFilter] = useState('all'); // 'all', 'yes', 'no'

  // View and pagination states
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Load CSV data
  useEffect(() => {
    const loadCSVData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/assets/applicant-list/Uraan AI Techathon.csv');
        const text = await response.text();

        Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            // Clean up the data - remove empty rows and trim whitespace
            const cleanedData = results.data
              .filter(row => {
                const teamLead = row['Team Lead Name'] || row['teamLeadName'] || '';
                return teamLead.trim() !== '';
              })
              .map(row => ({
                teamLeadName: (row['Team Lead Name'] || row['teamLeadName'] || '').trim(),
                projectName: (row['Project Name'] || row['projectName'] || '').trim(),
                city: (row['City'] || row['city'] || '').trim(),
                province: (row['Province'] || row['province'] || '').trim(),
                projectSector: (row['Project Sector'] || row['projectSector'] || '').trim(),
                womenInTech: (row['Women In Tech '] || row['Women In Tech'] || row['womenInTech'] || '').trim()
              }));

            setApplicants(cleanedData);
            setLoading(false);
          },
          error: (error) => {
            setError(error.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    loadCSVData();
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedProvinces, selectedSectors, selectedCities, womenInTechFilter]);

  // Get unique values for filters
  const uniqueProvinces = useMemo(() => {
    const provinces = applicants
      .map(a => a.province?.trim())
      .filter(Boolean)
      .filter(p => p.length > 0);
    const unique = [...new Set(provinces)];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [applicants]);

  const uniqueSectors = useMemo(() => {
    const sectors = applicants
      .map(a => a.projectSector?.trim())
      .filter(Boolean)
      .filter(s => s.length > 0);
    const unique = [...new Set(sectors)];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [applicants]);

  const uniqueCities = useMemo(() => {
    const cities = applicants
      .map(a => a.city?.trim())
      .filter(Boolean)
      .filter(c => c.length > 0);
    const unique = [...new Set(cities)];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [applicants]);

  // Filter and sort applicants
  const filteredAndSortedApplicants = useMemo(() => {
    let filtered = [...applicants];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(applicant =>
        applicant.teamLeadName.toLowerCase().includes(query) ||
        applicant.projectName.toLowerCase().includes(query)
      );
    }

    // Province filter
    if (selectedProvinces.length > 0) {
      filtered = filtered.filter(applicant =>
        selectedProvinces.includes(applicant.province)
      );
    }

    // Sector filter
    if (selectedSectors.length > 0) {
      filtered = filtered.filter(applicant =>
        selectedSectors.includes(applicant.projectSector)
      );
    }

    // City filter
    if (selectedCities.length > 0) {
      filtered = filtered.filter(applicant =>
        selectedCities.includes(applicant.city)
      );
    }

    // Women In Tech filter
    if (womenInTechFilter !== 'all') {
      filtered = filtered.filter(applicant => {
        const isWomenInTech = applicant.womenInTech.toLowerCase() === 'yes';
        return womenInTechFilter === 'yes' ? isWomenInTech : !isWomenInTech;
      });
    }

    // Sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key] || '';
        const bValue = b[sortConfig.key] || '';

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [applicants, searchQuery, selectedProvinces, selectedSectors, selectedCities, womenInTechFilter, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedApplicants.length / itemsPerPage);
  const paginatedApplicants = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedApplicants.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedApplicants, currentPage, itemsPerPage]);

  // Statistics
  const stats = useMemo(() => {
    const total = applicants.length;
    const filtered = filteredAndSortedApplicants.length;
    const womenInTechCount = applicants.filter(a => a.womenInTech.toLowerCase() === 'yes').length;
    const provincesCount = uniqueProvinces.length;
    const sectorsCount = uniqueSectors.length;

    return {
      total,
      filtered,
      womenInTechCount,
      provincesCount,
      sectorsCount
    };
  }, [applicants, filteredAndSortedApplicants, uniqueProvinces, uniqueSectors]);

  // Handle sorting
  const handleSort = (key) => {
    setSortConfig(prevConfig => {
      if (prevConfig.key === key) {
        return {
          key,
          direction: prevConfig.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return { key, direction: 'asc' };
    });
  };

  // Export functions
  const exportToCSV = () => {
    const headers = ['Team Lead Name', 'Project Name', 'City', 'Province', 'Project Sector', 'Women In Tech'];
    const csvContent = [
      headers.join(','),
      ...filteredAndSortedApplicants.map(applicant => [
        `"${applicant.teamLeadName}"`,
        `"${applicant.projectName}"`,
        `"${applicant.city}"`,
        `"${applicant.province}"`,
        `"${applicant.projectSector}"`,
        `"${applicant.womenInTech}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `uraan-applicants-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportToJSON = () => {
    const jsonContent = JSON.stringify(filteredAndSortedApplicants, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `uraan-applicants-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedProvinces([]);
    setSelectedSectors([]);
    setSelectedCities([]);
    setWomenInTechFilter('all');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading applicants...</p>
        </motion.div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-md text-center"
        >
          <p className="text-white text-lg mb-4">Error loading data</p>
          <p className="text-white/80">{error}</p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      {/* Top Nav Links inside Hero (only when Navbar hidden) */}
      {!showNav && (
        <>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 w-full z-20 px-4 sm:px-6 md:px-10 pt-3 sm:pt-4"
          >
            <div className="flex items-center justify-between">
              {/* Logo - Left side */}
              <div className="flex items-center">
                <a href="/" className="flex items-center gap-2 lg:gap-3">
                  <div className="flex items-center gap-0 shadow-lg rounded-lg overflow-hidden">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 relative bg-white p-1 sm:p-1.5 flex-shrink-0">
                      <Image
                        src="/logo.png"
                        alt="NCSIET-PK Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="h-9 sm:h-10 md:h-12 flex items-center bg-[#01411C] px-2 sm:px-2.5 md:px-3">
                      <span className="text-sm sm:text-base md:text-xl font-bold text-white whitespace-nowrap">
                        NCSIET-PK
                      </span>
                    </div>
                  </div>
                  <div className="hidden lg:flex flex-col">
                    <span className="text-[10px] text-white leading-tight">National Center for Science,</span>
                    <span className="text-[10px] text-white leading-tight">Innovation & Emerging Technologies</span>
                  </div>
                </a>
              </div>

              {/* Nav Links - Right side - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-3">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-5 py-2 rounded-full border-b-3 border-white text-white text-sm font-medium transition-all ${pathname === item.href
                      ? "bg-[#01411C] border-[#01411C]"
                      : "hover:bg-[#01411C] "
                      }`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              {/* Burger Menu - Visible on mobile - RIGHT SIDE */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMenu}
                className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </motion.button>
            </div>
          </motion.div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute top-16 left-4 right-4 sm:left-6 sm:right-6 md:left-10 md:right-10 z-30 lg:hidden overflow-hidden"
              >
                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
                  <div className="px-6 py-4 space-y-3">
                    {menuItems.map((item, index) => {
                      const isActive = pathname === item.href;
                      return (
                        <motion.a
                          key={item.name}
                          href={item.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block py-3 px-6 rounded-full text-center text-base font-medium border transition-all duration-200 ${isActive
                            ? "bg-green-600 text-white border-green-600"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-green-600 hover:text-white hover:border-green-600"
                            }`}
                        >
                          {item.name}
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 mt-10">
              Uraan AI Techathon
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Applicant List
            </p>
          </motion.div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-6 h-6 text-emerald-400" />
                <span className="text-white/80 text-sm">Total</span>
              </div>
              <p className="text-3xl font-bold text-white">{stats.total}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <span className="text-white/80 text-sm">Filtered</span>
              </div>
              <p className="text-3xl font-bold text-white">{stats.filtered}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <UserCheck className="w-6 h-6 text-teal-400" />
                <span className="text-white/80 text-sm">Women in Tech</span>
              </div>
              <p className="text-3xl font-bold text-white">{stats.womenInTechCount}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-6 h-6 text-emerald-300" />
                <span className="text-white/80 text-sm">Sectors</span>
              </div>
              <p className="text-3xl font-bold text-white">{stats.sectorsCount}</p>
            </motion.div>
          </div>

          {/* Filters and Controls */}
          <ApplicantFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedProvinces={selectedProvinces}
            setSelectedProvinces={setSelectedProvinces}
            selectedSectors={selectedSectors}
            setSelectedSectors={setSelectedSectors}
            selectedCities={selectedCities}
            setSelectedCities={setSelectedCities}
            womenInTechFilter={womenInTechFilter}
            setWomenInTechFilter={setWomenInTechFilter}
            uniqueProvinces={uniqueProvinces}
            uniqueSectors={uniqueSectors}
            uniqueCities={uniqueCities}
            resetFilters={resetFilters}
            viewMode={viewMode}
            setViewMode={setViewMode}
            exportToCSV={exportToCSV}
            exportToJSON={exportToJSON}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
            setCurrentPage={setCurrentPage}
          />

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 mb-8"
          >
            {viewMode === 'table' ? (
              <ApplicantTable
                applicants={paginatedApplicants}
                sortConfig={sortConfig}
                handleSort={handleSort}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginatedApplicants.map((applicant, index) => (
                  <ApplicantCard key={index} applicant={applicant} index={index} />
                ))}
              </div>
            )}

            {paginatedApplicants.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
                  <Users className="w-10 h-10 text-white/60" />
                </div>
                <p className="text-white/90 text-xl font-semibold mb-2">No applicants found</p>
                <p className="text-white/70">Try adjusting your filters to see more results.</p>
              </motion.div>
            )}
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="text-white/80">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedApplicants.length)} of {filteredAndSortedApplicants.length} applicants
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Previous
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-4 py-2 rounded-lg transition-colors ${currentPage === pageNum
                            ? 'bg-green-600 text-white'
                            : 'bg-white/10 hover:bg-white/20 text-white'
                          }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Next
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}

