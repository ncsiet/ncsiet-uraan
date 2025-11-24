'use client';

import { motion } from 'framer-motion';
import { MapPin, Briefcase, User, UserCheck } from 'lucide-react';

const sectorColors = {
  'Health': 'from-pink-500/20 to-rose-500/20 border-pink-500/30',
  'Healthcare': 'from-pink-500/20 to-rose-500/20 border-pink-500/30',
  'Education': 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
  'Agriculture': 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  'Agri': 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  'Governance': 'from-purple-500/20 to-violet-500/20 border-purple-500/30',
  'Software Industry': 'from-indigo-500/20 to-blue-500/20 border-indigo-500/30',
  'FinTech': 'from-yellow-500/20 to-amber-500/20 border-yellow-500/30',
  'Defense': 'from-red-500/20 to-orange-500/20 border-red-500/30',
  'Climate': 'from-teal-500/20 to-cyan-500/20 border-teal-500/30',
  'Energy': 'from-orange-500/20 to-yellow-500/20 border-orange-500/30',
  'Judiciary': 'from-violet-500/20 to-purple-500/20 border-violet-500/30',
  'Law': 'from-violet-500/20 to-purple-500/20 border-violet-500/30',
  'Manufacturing': 'from-gray-500/20 to-slate-500/20 border-gray-500/30',
};

const getSectorColor = (sector) => {
  for (const [key, color] of Object.entries(sectorColors)) {
    if (sector.toLowerCase().includes(key.toLowerCase())) {
      return color;
    }
  }
  return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30';
};

export default function ApplicantCard({ applicant, index = 0 }) {
  const sectorColor = getSectorColor(applicant.projectSector);
  const isWomenInTech = applicant.womenInTech.toLowerCase() === 'yes';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-gradient-to-br ${sectorColor} backdrop-blur-sm border rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer`}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-2 flex-1">
            {applicant.projectName}
          </h3>
          {isWomenInTech && (
            <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-1 bg-pink-500/30 text-pink-200 rounded-full text-xs">
              <UserCheck className="w-3 h-3" />
              WIT
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-white/80 text-sm">
          <User className="w-4 h-4" />
          <span className="truncate">{applicant.teamLeadName}</span>
        </div>
      </div>

      {/* Sector Badge */}
      <div className="mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg max-w-full">
          <Briefcase className="w-4 h-4 text-white/80 flex-shrink-0" />
          <span className="text-white/90 text-sm font-medium truncate">
            {applicant.projectSector}
          </span>
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-white/70">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{applicant.city}</span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{applicant.province}</span>
        </div>
      </div>
    </motion.div>
  );
}

