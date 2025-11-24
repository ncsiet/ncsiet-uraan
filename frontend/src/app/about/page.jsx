'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link2, Rocket, Telescope, Globe, Scale, Sprout, Megaphone, Target } from 'lucide-react';

export default function AboutPage() {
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

  const challenges = [
    'Lack of a unified national platform to harness science, innovation, and emerging technologies',
    'Limited support for young scientists and researchers, particularly in AI, biotech, and clean tech',
    'Weak industry-academia linkages preventing commercialization of research',
    'Underrepresentation in global science diplomacy and international tech alliances',
    'Absence of coordinated foresight and policy advisory mechanisms on frontier technologies',
    'Gender and regional disparities in access to innovation and research opportunities'
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/assets/about/1.jpg"
          alt="NCSIET-PK About"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-cyan-900/90" />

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
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            National Center for Science, Innovation & Emerging Technologies
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-light"
          >
            Empowering Science. Inspiring Innovation. Shaping the Future.
          </motion.p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="relative py-24 px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-300 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            {/* Badge with Icon */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm mb-8 shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              THE CHALLENGE WE FACE
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight"
            >
              Context and<br className="hidden md:block" />
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Problem Statement</span>
            </motion.h2>

            {/* Description Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-w-5xl mx-auto"
            >
              <div className="relative bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl border-2 border-gray-200 overflow-hidden">
                {/* Decorative corner */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-orange-100 to-red-100 rounded-full blur-2xl"></div>

                <div className="relative z-10">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                        Pakistan is undergoing a <strong className="text-orange-600">critical transition</strong>. While global economies accelerate into the <strong className="text-orange-600">Fourth Industrial Revolution</strong> — characterized by artificial intelligence, biotech, clean energy, quantum technologies, and space innovation — <strong className="text-red-600">Pakistan risks falling behind</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Key Technologies Badges */}
                  <div className="flex flex-wrap gap-3 justify-center mt-8 pt-8 border-t border-gray-200">
                    {['AI', 'Biotech', 'Clean Energy', 'Quantum Tech', 'Space Innovation'].map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 font-semibold text-sm border border-orange-200"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group relative bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                {/* Gradient accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 to-red-500 group-hover:w-2 transition-all duration-300"></div>

                {/* Icon */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">{challenge}</p>
                  </div>
                </div>

                {/* Decorative corner element */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-20 px-8 bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why It Matters: The National Imperative
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-xl leading-relaxed">
                Pakistan has one of the <strong>largest youth populations in the world</strong>, with over 64% under the age of 30. Simultaneously, we face complex challenges — from climate vulnerability to low R&D investment and digital skill gaps.
              </p>
              <p className="text-xl leading-relaxed">
                To secure a competitive and resilient future, Pakistan must invest in a new science and innovation architecture that is <strong>inclusive, globally connected, and future-ready</strong>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Youth Population', value: '64%', desc: 'Under 30 years' },
                { label: 'Global Innovation Index', value: 'Low', desc: 'Need to improve' },
                { label: 'R&D Investment', value: '<1%', desc: 'Of GDP' },
                { label: 'Digital Skills Gap', value: 'High', desc: 'Critical shortage' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center"
                >
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="font-semibold mb-1">{stat.label}</div>
                  <div className="text-sm text-white/80">{stat.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-6 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm mb-4">
              OUR CORE OBJECTIVES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              8 Pillars of Impact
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
                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center mb-4">
                  <objective.icon className="w-6 h-6 text-blue-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{objective.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{objective.description}</p>
              </motion.div>
            ))}
          </div>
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
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-12 rounded-[3rem] text-white h-full flex flex-col justify-center">
                <svg className="w-16 h-16 mb-6 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                <p className="text-xl leading-relaxed text-white/95">
                  To catalyze Pakistan's transition into a <strong>knowledge-based economy</strong> through science-driven innovation, emerging technology governance, and inclusive national collaboration.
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
                <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                <p className="text-xl leading-relaxed text-white/95">
                  To serve as a <strong>strategic hub</strong> for fostering scientific excellence, enabling innovation ecosystems, guiding responsible tech adoption, and engaging global partners for Pakistan's socio-economic transformation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Join the Movement
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Be part of Pakistan's transformation into a science and innovation powerhouse
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programs"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-700 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl"
              >
                Explore Programs
              </a>
              <a
                href="/get-involved"
                className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
              >
                Get Involved
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
