'use client';

import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import WaveDivider from '../generic/WaveDivider';
import { Users, Rocket, FileText, Globe, UserCheck, Tent } from 'lucide-react';

const StatCounter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const startTime = Date.now();
      const endTime = startTime + (duration * 1000);

      const animate = () => {
        const now = Date.now();
        const remaining = Math.max(0, endTime - now);
        const progress = Math.min(1, 1 - (remaining / (duration * 1000)));

        if (progress < 1) {
          setCount(Math.floor(end * progress));
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, hasAnimated, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      value: 5000,
      suffix: '+',
      label: 'Youth Trained',
      sublabel: 'In emerging tech fields',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Rocket,
      value: 100,
      suffix: '+',
      label: 'Startup Grants',
      sublabel: 'Awarded annually',
      color: 'from-purple-500 to-pink-400'
    },
    {
      icon: FileText,
      value: 30,
      suffix: '+',
      label: 'Policy Outputs',
      sublabel: 'Foresight briefs & white papers',
      color: 'from-green-500 to-teal-400'
    },
    {
      icon: Globe,
      value: 15,
      suffix: '+',
      label: 'International MOUs',
      sublabel: 'Global partnerships',
      color: 'from-orange-500 to-red-400'
    },
    {
      icon: UserCheck,
      value: 2000,
      suffix: '+',
      label: 'Women Beneficiaries',
      sublabel: 'In STEM programs',
      color: 'from-pink-500 to-rose-400'
    },
    {
      icon: Tent,
      value: 25,
      suffix: '+',
      label: 'Science Festivals',
      sublabel: 'Public events annually',
      color: 'from-indigo-500 to-purple-400'
    }
  ];

  return (
    <section className="relative bg-[#eaf1ff] overflow-hidden">
      {/* Top Wave Divider */}
      <WaveDivider position="top" color="gray-dark" />

      <div className="py-20 px-8 bg-gray-900 text-white relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2 rounded-full bg-white/10 text-white font-semibold text-sm mb-4">
            IMPACT METRICS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            3-Year Outlook (2025-2028)
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Building Pakistan's innovation future through measurable impact
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-300">
                {/* Icon with Gradient Background */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                {/* Value */}
                <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  <StatCounter end={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-gray-400 text-sm">{stat.sublabel}</p>

                {/* Decorative Element */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-300 mb-6 text-lg">
            Join us in building a smarter, inclusive, and future-ready Pakistan
          </p>
          <motion.a
            href="/get-involved"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl"
          >
            Get Involved
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div> */}
      </div>
      </div>

      {/* Bottom Wave Divider */}
      <WaveDivider position="bottom" color="gray-dark" />
    </section>
  );
};

export default StatsSection;
