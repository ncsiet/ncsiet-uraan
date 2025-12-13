'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link2, Rocket, Telescope, Globe, Scale, Sprout, Megaphone, Target, TrendingDown, Users2, GitBranch, Briefcase, Zap, BarChart3, Network, Lightbulb, Shield, Microscope, Bot, Dna, GraduationCap, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const institutionalRoles = [
    {
      title: 'Coordinator',
      description: 'Connecting academia, government, private sector, freelancers, and youth.',
      icon: Network
    },
    {
      title: 'Capacity Builder',
      description: 'Developing skills, funding research translation, accelerating startups.',
      icon: Lightbulb
    },
    {
      title: 'Ethics & Standards Hub',
      description: 'Ensuring safe, responsible and globally interoperable tech adoption.',
      icon: Shield
    },
    {
      title: 'Global Connector',
      description: 'Integrating Pakistan into international science & technology networks.',
      icon: Globe
    }
  ];

  const whyPakistanNeeds = [
    {
      icon: TrendingDown,
      stat: '<0.2%',
      text: 'Pakistan invests <0.2% of GDP in R&D (global average: 2.4%).'
    },
    {
      icon: Users2,
      stat: 'Limited',
      text: 'Youth lack pathways in AI, biotech, robotics, clean energy, space tech.'
    },
    {
      icon: GitBranch,
      stat: 'Fragmented',
      text: 'Innovation ecosystems remain fragmented.'
    },
    {
      icon: Briefcase,
      stat: 'No Support',
      text: 'Freelancers lack institutional support and transition routes to product entrepreneurship.'
    },
    {
      icon: Zap,
      stat: 'Slow',
      text: 'Emerging tech adoption is slow, unregulated, and disconnected.'
    },
    {
      icon: BarChart3,
      stat: '#99',
      text: 'Pakistan ranks 99th in Global Innovation Index (India: 38, China: 10).'
    }
  ];

  const objectives = [
    {
      icon: Link2,
      title: 'Bridge Science, Innovation, and Policy',
      description: 'Facilitate cross-sector collaboration between researchers, innovators, industry leaders, and policymakers to co-create solutions for national development and global competitiveness.'
    },
    {
      icon: Rocket,
      title: 'Empower Young Scientists and Innovators',
      description: 'Create structured pipelines of support — through fellowships, grants, mentorship, and global exposure — for youth working on frontier technologies like AI, biotech, clean energy, and space.'
    },
    {
      icon: Telescope,
      title: 'Establish a National Foresight and Research Hub',
      description: 'Conduct strategic foresight, technology horizon scanning, and publish white papers to guide Pakistan\'s preparedness in emerging technological domains.'
    },
    {
      icon: Globe,
      title: 'Foster International Science and Technology Collaboration',
      description: 'Build partnerships with international organizations, universities, science networks, and multilateral donors to ensure Pakistan\'s visibility and participation in global innovation ecosystems.'
    },
    {
      icon: Scale,
      title: 'Advance Responsible Technology and Ethical Innovation',
      description: 'Promote principles of inclusion, equity, safety, and accountability in the use of new technologies through regulatory advisory and public engagement.'
    },
    {
      icon: Sprout,
      title: 'Support Inclusive Innovation and Regional Uplift',
      description: 'Develop regional innovation nodes and outreach programs to engage underrepresented communities — especially women, rural talent, and students from underserved regions.'
    },
    {
      icon: Megaphone,
      title: 'Promote Science Communication and Public Literacy',
      description: 'Launch national campaigns and fellowships to make science accessible and inspire curiosity, especially among school children and the general public.'
    },
    {
      icon: Target,
      title: 'Catalyze Innovation for Sustainable Development',
      description: 'Align innovation programs with SDGs — especially in agriculture, health, climate, and education — to solve real-world problems using low-cost, high-impact technologies.'
    }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <Image
          src="/assets/about/1.jpg"
          alt="NCSIET-PK About"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-emerald-800/90 to-teal-900/90" />

        <div className="relative z-10 text-center text-white px-8 max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 rounded-full border-2 border-white/50 text-white text-sm font-medium tracking-wider backdrop-blur-sm bg-white/10 mb-6"
          >
            ABOUT US
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            National Center for Science, Innovation & Emerging Technologies
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl font-light"
          >
            Empowering Science. Inspiring Innovation. Shaping the Future.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-500 p-12 rounded-[3rem] text-white h-full flex flex-col justify-center">
                <svg className="w-16 h-16 mb-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <h3 className="text-3xl font-bold mb-6">Vision</h3>
                <p className="text-xl leading-relaxed text-white/95">
                  To position Pakistan as a <strong>knowledge-driven, technology-enabled nation</strong> where science fuels innovation, innovation drives emerging technologies, and technology powers socio-economic resilience and global competitiveness.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gray-900 p-12 rounded-[3rem] text-white h-full flex flex-col justify-center">
                <svg className="w-16 h-16 mb-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <h3 className="text-3xl font-bold mb-6">Mission</h3>
                <p className="text-xl leading-relaxed text-white/95">
                  To serve as Pakistan's <strong>central hub</strong> for scientific excellence, youth empowerment, innovation acceleration, responsible technology governance, and global research collaboration.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Institutional Roles */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              OUR INSTITUTIONAL ROLES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What NCSIET Does
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {institutionalRoles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4 mx-auto">
                  <role.icon className="w-7 h-7 text-green-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{role.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pakistan Needs NCSIET */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              THE CHALLENGE
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Pakistan Needs NCSIET
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyPakistanNeeds.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 group text-center"
              >
                <div className="flex flex-col h-full items-center">
                  <div className="flex flex-col items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 group-hover:from-green-500 group-hover:to-emerald-500 transition-all duration-300">
                      <item.icon className="w-6 h-6 text-green-600 group-hover:text-white transition-colors duration-300" strokeWidth={2.5} />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-green-50 text-green-700 font-bold text-sm border border-green-200">
                      {item.stat}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-1">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12 text-xl text-gray-700 max-w-4xl mx-auto"
          >
            NCSIET addresses these national gaps with a <strong>unified, high-impact, future-facing framework</strong>.
          </motion.p>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              CORE OBJECTIVES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Core Objectives of NCSIET-PK
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-50 p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4 mx-auto">
                  <objective.icon className="w-6 h-6 text-green-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{objective.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{objective.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Role of Young Pakistani Scientists & Innovators */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              YOUTH EMPOWERMENT
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Role of Young Pakistani Scientists & Innovators
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto">
              At the heart of NCSIET-PK lies the <strong>empowerment of young minds</strong> — researchers, developers, engineers, and policy entrepreneurs.
            </p>
          </motion.div>

          {/* First row - 3 cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {[
              {
                title: 'Launch Fellowships and Innovation Challenge Grants',
                desc: 'for university students and early-career scientists',
                icon: GraduationCap
              },
              {
                title: 'Establish a Young Scientists Network',
                desc: 'for cross-border knowledge exchange',
                icon: Globe
              },
              {
                title: 'Provide training in AI, biotech, and clean tech',
                desc: 'through micro-credential programs',
                icon: Lightbulb
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-7 h-7 text-green-600" strokeWidth={2} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Second row - 2 cards centered */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            {[
              {
                title: 'Mentor and incubate youth-led startups',
                desc: 'and research ventures',
                icon: Rocket
              },
              {
                title: 'Facilitate participation in global conferences',
                desc: 'hackathons, and think tank dialogues',
                icon: Target
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 3) * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-7 h-7 text-green-600" strokeWidth={2} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Quote box at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-600 to-emerald-500 rounded-2xl p-8 text-white max-w-4xl mx-auto"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Sparkles className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <p className="text-xl leading-relaxed">
                This platform will recognize youth <strong>not just as beneficiaries</strong>, but as <strong>architects of Pakistan's scientific and technological future</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              FOCUS AREAS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              9 Strategic Technology Domains
            </h2>
          </motion.div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-green-200">
                  <th className="text-left py-4 px-6 text-gray-900 font-bold text-lg">Division</th>
                  <th className="text-left py-4 px-6 text-gray-900 font-bold text-lg">Key Components</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    division: 'Scientific Research & Education',
                    components: 'Research programs, education reform, science outreach',
                    icon: Microscope
                  },
                  {
                    division: 'Emerging Tech & AI',
                    components: 'AI for development (AI4D), ethical AI, national talent pipeline',
                    icon: Bot
                  },
                  {
                    division: 'Biotech & Health Innovation',
                    components: 'Genomics, bioinformatics, pandemic preparedness',
                    icon: Dna
                  },
                  {
                    division: 'Climate & Clean Energy',
                    components: 'Agri-tech, decarbonization R&D, water-tech, circular economy',
                    icon: Sprout
                  },
                  {
                    division: 'Space & Frontier Tech',
                    components: 'CubeSats, quantum computing, neurotech, robotics',
                    icon: Rocket
                  },
                  {
                    division: 'Policy & Governance',
                    components: 'Tech regulation, foresight reports, risk frameworks',
                    icon: Scale
                  },
                  {
                    division: 'Science Diplomacy',
                    components: 'G77, OIC, UNESCO, Global South cooperation',
                    icon: Globe
                  },
                  {
                    division: 'Women in Innovation',
                    components: 'Gender parity in STEM, women-led incubators',
                    icon: Users2
                  },
                  {
                    division: 'Digital Inclusion',
                    components: 'Programs for remote and underserved youth and regions',
                    icon: Network
                  }
                ].map((area, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-green-100 hover:bg-white/50 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center flex-shrink-0">
                          <area.icon className="w-5 h-5 text-green-600" strokeWidth={2} />
                        </div>
                        {area.division}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{area.components}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* National and Global Alignment */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              STRATEGIC ALIGNMENT
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              National and Global Alignment
            </h2>
            <p className="text-xl text-gray-700">
              The Center aligns with national priorities and international frameworks
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-600 to-emerald-500 p-8 rounded-3xl text-white"
            >
              <h3 className="text-2xl font-bold mb-6">National Frameworks</h3>
              <ul className="space-y-3">
                {[
                  'Pakistan Vision 2025',
                  'Digital Pakistan',
                  'Science Policy 2022'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900 p-8 rounded-3xl text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Global Frameworks</h3>
              <ul className="space-y-3">
                {[
                  'UN SDGs (especially 4, 9, 13, 17)',
                  'World Bank Human Capital Framework',
                  'Global Innovation Index (WIPO)',
                  'UNESCO Science and Technology Strategy',
                  'WEF and OECD Emerging Tech Roadmaps'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl border border-green-200 text-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Partnership Organizations</h3>
            <p className="text-gray-700 leading-relaxed">
              NCSIET aims to build credibility with organizations like <strong>UNESCO, MIT REAP, GIZ, USAID, IEEE, COMSTECH, OIC</strong>, and others.
            </p>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
