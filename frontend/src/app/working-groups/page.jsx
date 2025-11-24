'use client';

import { motion } from 'framer-motion';
import WorkingGroupCard from '@/components/programs/WorkingGroupCard';
import { Bot, Dna, Sprout, Rocket, Shield, Telescope, Users, Lightbulb, Heart, Scale, BookOpen, Globe, Building, Factory, Radio } from 'lucide-react';

export default function WorkingGroupsPage() {
  const workingGroups = [
    {
      icon: Bot,
      name: 'AI Frontier',
      description: 'Artificial Intelligence, machine learning, robotics, quantum computing, AI ethics',
      color: 'blue'
    },
    {
      icon: Dna,
      name: 'BioNext',
      description: 'Biotechnology, CRISPR, agri-genomics, synthetic biology, bio-entrepreneurship',
      color: 'purple'
    },
    {
      icon: Sprout,
      name: 'GreenTech Nexus',
      description: 'Clean energy, climate tech, water/agri innovation, circular economy, SDG 13',
      color: 'green'
    },
    {
      icon: Rocket,
      name: 'AstroLab',
      description: 'Space science, nanosatellites, aerospace innovation, engineering R&D',
      color: 'indigo'
    },
    {
      icon: Shield,
      name: 'DigiCivics',
      description: 'Digital governance, cyber law, blockchain, Web3, digital rights, e-identity',
      color: 'cyan'
    },
    {
      icon: Telescope,
      name: 'ForesightX',
      description: 'Strategic foresight, tech horizon scanning, future of work, risk governance',
      color: 'orange'
    },
    {
      icon: Users,
      name: 'SheInnovates',
      description: 'Women in STEM, leadership, rural innovators, mentorship and female founders',
      color: 'pink'
    },
    {
      icon: Lightbulb,
      name: 'GenSpark',
      description: 'Youth innovation, talent acceleration, regional programs, university engagement',
      color: 'blue'
    },
    {
      icon: Heart,
      name: 'HealthVerse',
      description: 'Bioinformatics, digital health, AMR, One Health, national health innovation policy',
      color: 'teal'
    },
    {
      icon: Scale,
      name: 'EthicsCode',
      description: 'Responsible innovation, tech regulation, dual-use governance, digital justice',
      color: 'purple'
    },
    {
      icon: BookOpen,
      name: 'EduLabs',
      description: 'EdTech, STEM/STEAM reform, talent pipelines, school/university curriculum integration',
      color: 'green'
    },
    {
      icon: Globe,
      name: 'GlobalBridge',
      description: 'International collaboration, diaspora engagement, science diplomacy',
      color: 'indigo'
    },
    {
      icon: Building,
      name: 'ImpactCore',
      description: 'Community innovation, local SDG solutions, frugal science for underserved areas',
      color: 'orange'
    },
    {
      icon: Factory,
      name: 'InnoNation',
      description: 'National innovation ecosystems, startup pipelines, R&D commercialization',
      color: 'cyan'
    },
    {
      icon: Radio,
      name: 'SciConnect',
      description: 'Science communication, media training, public literacy, storytelling, citizen science',
      color: 'pink'
    }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-8 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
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
              15 SPECIALIZED GROUPS
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Working Groups
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            >
              Thematic expert groups delivering policy briefs, national programs, and international engagement across frontier technologies
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Working Groups Grid */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Specialized Expertise Across Domains
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each working group focuses on specific technology domains, delivering actionable insights and fostering collaboration
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workingGroups.map((group, index) => (
              <WorkingGroupCard
                key={index}
                {...group}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Examples of Working Group Activities
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                wg: 'AI Frontier',
                activity: 'Publishing a national policy brief on Responsible AI for Public Services, in collaboration with MoITT and Ignite',
                icon: Bot
              },
              {
                wg: 'BioNext',
                activity: 'Launching a synthetic biology bootcamp in partnership with university biotech departments and WHO',
                icon: Dna
              },
              {
                wg: 'GreenTech Nexus',
                activity: 'Co-hosting Pakistan\'s first Youth Climate Innovation Hackathon with UNDP',
                icon: Sprout
              },
              {
                wg: 'SheInnovates',
                activity: 'Awarding seed grants to 15 women-led STEM projects through the WITS microfunding initiative',
                icon: Users
              },
              {
                wg: 'GlobalBridge',
                activity: 'Signing MoUs with Pakistani diaspora researchers in Canada and the UK for joint tech research',
                icon: Globe
              },
              {
                wg: 'InnoNation',
                activity: 'Organizing the Startup Exchange Series — connecting youth startups to investors and mentors nationwide',
                icon: Factory
              }
            ].map((example, index) => {
              const ExampleIcon = example.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-3xl border border-blue-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <ExampleIcon className="w-10 h-10 text-blue-600" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-blue-600 mb-3">{example.wg}</h3>
                      <p className="text-gray-700 leading-relaxed">{example.activity}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join a Working Group
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Contribute your expertise, collaborate with thought leaders, and shape Pakistan's innovation future
            </p>
            <a
              href="/get-involved"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              Express Interest
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
