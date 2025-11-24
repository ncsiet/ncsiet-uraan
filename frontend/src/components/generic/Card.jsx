'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Card = ({
  image,
  category,
  title,
  description,
  categoryColor = 'text-blue-600',
  index = 0,
  link = '#'
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
      className="relative bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-pink-50/40 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-visible group"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden rounded-t-3xl">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-8 pb-6">
        {/* Category */}
        <p className={`text-sm font-bold uppercase tracking-wider mb-3 ${categoryColor}`}>
          {category}
        </p>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
          {title}
        </h3>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 mb-4"></div>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-16">
          {description}
        </p>
      </div>

      {/* Bottom Right Notch with Arrow Button */}
      {/* <div className="absolute bottom-0 right-0">
        <div className="relative">
          <div className="w-28 h-28 bg-transparent rounded-tl-[4rem]"></div>

          <motion.a
            href={link}
            whileHover={{ scale: 1.1, rotate: -45 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-6 right-6 w-16 h-16 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-300 shadow-xl"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.a>
        </div>
      </div> */}
    </motion.div>
  );
};

export default Card;
