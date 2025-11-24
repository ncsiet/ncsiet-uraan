'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import WaveDivider from '@/components/generic/WaveDivider';
import { Microscope, Bot, Dna, Sprout, Rocket, Scale, Globe, Users, Smartphone } from 'lucide-react';

export default function FocusAreasPage() {
  const focusAreas = [
    {
      icon: Microscope,
      title: 'Scientific Research & Education',
      description: 'Research programs, education reform, science outreach',
      details: [
        'University research partnerships',
        'STEM curriculum development',
        'Science literacy campaigns',
        'Research infrastructure support'
      ],
      image: '/assets/focus-areas/1.jpg',
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      icon: Bot,
      title: 'Emerging Tech & AI',
      description: 'AI for development (AI4D), ethical AI, national talent pipeline',
      details: [
        'AI ethics and governance frameworks',
        'Machine learning bootcamps',
        'Robotics and automation research',
        'Quantum computing readiness'
      ],
      image: '/assets/focus-areas/2.jpg',
      gradient: 'from-purple-600 to-pink-500'
    },
    {
      icon: Dna,
      title: 'Biotech & Health Innovation',
      description: 'Genomics, bioinformatics, pandemic preparedness',
      details: [
        'CRISPR and gene editing research',
        'Digital health platforms',
        'Antimicrobial resistance (AMR) solutions',
        'One Health policy integration'
      ],
      image: '/assets/focus-areas/3.jpg',
      gradient: 'from-green-600 to-teal-500'
    },
    {
      icon: Sprout,
      title: 'Climate & Clean Energy',
      description: 'Agri-tech, decarbonization R&D, water-tech, circular economy',
      details: [
        'Renewable energy solutions',
        'Smart agriculture innovations',
        'Water conservation technology',
        'Carbon capture research'
      ],
      image: '/assets/focus-areas/1.jpg',
      gradient: 'from-emerald-600 to-green-500'
    },
    {
      icon: Rocket,
      title: 'Space & Frontier Tech',
      description: 'CubeSats, quantum computing, neurotech, robotics',
      details: [
        'Nanosatellite development',
        'Space technology applications',
        'Advanced materials research',
        'Quantum technology exploration'
      ],
      image: '/assets/focus-areas/2.jpg',
      gradient: 'from-indigo-600 to-blue-500'
    },
    {
      icon: Scale,
      title: 'Policy & Governance',
      description: 'Tech regulation, foresight reports, risk frameworks',
      details: [
        'Technology policy development',
        'Regulatory frameworks',
        'Risk assessment models',
        'Foresight and scenario planning'
      ],
      image: '/assets/focus-areas/3.jpg',
      gradient: 'from-orange-600 to-red-500'
    },
    {
      icon: Globe,
      title: 'Science Diplomacy',
      description: 'G77, OIC, UNESCO, Global South cooperation',
      details: [
        'International partnerships',
        'Multilateral collaboration',
        'Diaspora engagement',
        'Knowledge exchange programs'
      ],
      image: '/assets/focus-areas/1.jpg',
      gradient: 'from-cyan-600 to-blue-500'
    },
    {
      icon: Users,
      title: 'Women in Innovation',
      description: 'Gender parity in STEM, women-led incubators',
      details: [
        'Female leadership programs',
        'Women-led startup support',
        'STEM scholarships for women',
        'Mentorship networks'
      ],
      image: '/assets/focus-areas/2.jpg',
      gradient: 'from-pink-600 to-rose-500'
    },
    {
      icon: Smartphone,
      title: 'Digital Inclusion',
      description: 'Programs for remote and underserved youth and regions',
      details: [
        'Rural connectivity initiatives',
        'Digital literacy programs',
        'Mobile learning platforms',
        'Inclusive tech access'
      ],
      image: '/assets/focus-areas/3.jpg',
      gradient: 'from-violet-600 to-purple-500'
    }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-8 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-6 py-2 rounded-full border-2 border-white/50 text-white text-sm font-medium tracking-wider backdrop-blur-sm bg-white/10 mb-6"
            >
              THEMATIC DIVISIONS
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Focus Areas
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            >
              Driving innovation across key technology domains to build Pakistan's future
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas Grid */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              9 Strategic Technology Domains
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each focus area represents a critical pillar of Pakistan's innovation ecosystem
            </p>
          </motion.div>

          <div className="space-y-12">
            {focusAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-white rounded-3xl shadow-xl overflow-hidden`}
              >
                {/* Image */}
                <div className="relative w-full lg:w-1/2 h-80 lg:h-96">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${area.gradient} opacity-60`} />

                  {/* Icon Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <area.icon className="w-32 h-32 text-white opacity-80" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${area.gradient} text-white text-sm font-semibold mb-4`}>
                    <area.icon className="w-4 h-4" strokeWidth={2} />
                    Focus Area
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {area.title}
                  </h3>

                  <p className="text-lg text-gray-600 mb-6">
                    {area.description}
                  </p>

                  <div className="space-y-3">
                    {area.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Components Table */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Key Components by Division
            </h2>
          </motion.div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-blue-200">
                  <th className="text-left py-4 px-6 text-gray-900 font-bold">Division</th>
                  <th className="text-left py-4 px-6 text-gray-900 font-bold">Key Components</th>
                </tr>
              </thead>
              <tbody>
                {focusAreas.slice(0, 8).map((area, index) => (
                  <tr key={index} className="border-b border-blue-100 hover:bg-white/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      <div className="flex items-center gap-3">
                        <area.icon className="w-6 h-6 text-blue-600" strokeWidth={2} />
                        {area.title}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{area.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-white overflow-hidden">
        {/* Top Wave Divider */}
        <WaveDivider position="top" color="cyan" />

        <div className="py-20 px-8 bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Explore Our Programs
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Discover how we're advancing innovation across all these focus areas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programs"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
              >
                View Programs
              </a>
              <a
                href="/working-groups"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                Working Groups
              </a>
            </div>
          </motion.div>
        </div>
        </div>
      </section>
    </main>
  );
}
