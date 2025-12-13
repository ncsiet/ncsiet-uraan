'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Microscope, Bot, Dna, Sprout, Rocket, Scale, Globe, Users, Smartphone } from 'lucide-react';

export default function FocusAreasPage() {
  const focusAreas = [
    {
      icon: Microscope,
      title: 'Scientific Research & Education',
      description: 'Research programs, education reform, science outreach',
      gradient: 'from-green-600 to-emerald-500',
      image: '/assets/focus-areas/research.jpg'
    },
    {
      icon: Bot,
      title: 'Emerging Tech & AI',
      description: 'AI for development (AI4D), ethical AI, national talent pipeline',
      gradient: 'from-emerald-600 to-teal-500',
      image: '/assets/focus-areas/ai.jpg'
    },
    {
      icon: Dna,
      title: 'Biotech & Health Innovation',
      description: 'Genomics, bioinformatics, pandemic preparedness',
      gradient: 'from-green-600 to-teal-500',
      image: '/assets/focus-areas/bio tech.jpg'
    },
    {
      icon: Sprout,
      title: 'Climate & Clean Energy',
      description: 'Agri-tech, decarbonization R&D, water-tech, circular economy',
      gradient: 'from-emerald-600 to-green-500',
      image: '/assets/focus-areas/clean energy.jpg'
    },
    {
      icon: Rocket,
      title: 'Space & Frontier Tech',
      description: 'CubeSats, quantum computing, neurotech, robotics',
      gradient: 'from-teal-600 to-emerald-500',
      image: '/assets/focus-areas/space.jpg'
    },
    {
      icon: Scale,
      title: 'Policy & Governance',
      description: 'Tech regulation, foresight reports, risk frameworks',
      gradient: 'from-green-700 to-emerald-600',
      image: '/assets/focus-areas/policy.jpg'
    },
    {
      icon: Globe,
      title: 'Science Diplomacy',
      description: 'G77, OIC, UNESCO, Global South cooperation',
      gradient: 'from-teal-600 to-green-500',
      image: '/assets/focus-areas/ScienceDiplomacy.jpg'
    },
    {
      icon: Users,
      title: 'Women in Innovation',
      description: 'Gender parity in STEM, women-led incubators',
      gradient: 'from-emerald-700 to-teal-600',
      image: '/assets/focus-areas/womenInnovation.jpg'
    },
    {
      icon: Smartphone,
      title: 'Digital Inclusion',
      description: 'Programs for remote and underserved youth and regions',
      gradient: 'from-green-600 to-teal-600',
      image: '/assets/focus-areas/digitaInclusion.jpg'
    }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-8 pt-44 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white overflow-hidden">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group"
              >
                <div className="relative h-96 overflow-hidden">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${area.gradient} opacity-30 group-hover:opacity-20 transition-opacity duration-300`}></div>
                  <div className="absolute bottom-4 left-4 p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                    <area.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h3>
                  <p className="text-gray-600">{area.description}</p>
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

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-green-200">
                  <th className="text-left py-4 px-6 text-gray-900 font-bold">Division</th>
                  <th className="text-left py-4 px-6 text-gray-900 font-bold">Key Components</th>
                </tr>
              </thead>
              <tbody>
                {focusAreas.map((area, index) => (
                  <tr key={index} className="border-b border-green-100 hover:bg-white/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      <div className="flex items-center gap-3">
                        <area.icon className="w-6 h-6 text-green-600" strokeWidth={2} />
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
      <section className="py-20 px-8 bg-gradient-to-br from-green-800 to-emerald-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Explore Our Vision 2030
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Discover how we're advancing innovation across all these focus areas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/future-plans"
                className="px-8 py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
              >
                Vision 2030
              </a>
              <a
                href="/about"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                About NCSIET
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
