'use client';

import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, UserCheck } from 'lucide-react';

export default function ApplicantTable({ applicants, sortConfig, handleSort }) {
  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return null;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-4 h-4 inline-block ml-1" />
    ) : (
      <ArrowDown className="w-4 h-4 inline-block ml-1" />
    );
  };

  const columns = [
    { key: 'teamLeadName', label: 'Team Lead Name' },
    { key: 'projectName', label: 'Project Name' },
    { key: 'city', label: 'City' },
    { key: 'province', label: 'Province' },
    { key: 'projectSector', label: 'Project Sector' },
    { key: 'womenInTech', label: 'Women In Tech' }
  ];

  return (
    <div className="overflow-x-auto -mx-6 px-6">
      <table className="w-full min-w-[800px]">
        <thead>
          <tr className="border-b-2 border-white/20">
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => handleSort(column.key)}
                className="px-3 sm:px-4 py-3 sm:py-4 text-left text-white font-semibold cursor-pointer hover:bg-white/10 transition-colors whitespace-nowrap text-sm sm:text-base"
              >
                <div className="flex items-center gap-1">
                  {column.label}
                  {getSortIcon(column.key)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {applicants.map((applicant, index) => (
            <motion.tr
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
              className="border-b border-white/10 hover:bg-white/5 transition-colors"
            >
              <td className="px-3 sm:px-4 py-3 sm:py-4 text-white/90 text-sm sm:text-base">
                {applicant.teamLeadName}
              </td>
              <td className="px-3 sm:px-4 py-3 sm:py-4 text-white/90 text-sm sm:text-base">
                {applicant.projectName}
              </td>
              <td className="px-3 sm:px-4 py-3 sm:py-4 text-white/80 text-sm sm:text-base">
                {applicant.city}
              </td>
              <td className="px-3 sm:px-4 py-3 sm:py-4 text-white/80 text-sm sm:text-base">
                {applicant.province}
              </td>
              <td className="px-3 sm:px-4 py-3 sm:py-4 text-white/80">
                <span className="px-2 sm:px-3 py-1 bg-blue-500/20 rounded-full text-xs sm:text-sm">
                  {applicant.projectSector}
                </span>
              </td>
              <td className="px-3 sm:px-4 py-3 sm:py-4">
                {applicant.womenInTech.toLowerCase() === 'yes' ? (
                  <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-xs sm:text-sm">
                    <UserCheck className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Yes</span>
                  </span>
                ) : (
                  <span className="px-2 sm:px-3 py-1 bg-gray-500/20 text-gray-300 rounded-full text-xs sm:text-sm">
                    <span className="hidden sm:inline">No</span>
                  </span>
                )}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

