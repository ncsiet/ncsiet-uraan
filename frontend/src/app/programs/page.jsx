'use client';

import { motion } from 'framer-motion';
import ProgramCard from '@/components/programs/ProgramCard';
import { Rocket, Brain, Globe, Satellite, GraduationCap, BookOpen, Users } from 'lucide-react';

export default function ProgramsPage() {
  const programs = [
    {
      icon: Rocket,
      title: 'NCSIET FutureTech Fellowship Program',
      subtitle: 'YOUTH INNOVATION',
      description: 'Annual fellowships for youth-led projects in AI, clean energy, space, biotech, and frontier technologies.',
      features: [
        'Research funding and mentorship',
        'Policy white paper support',
        'MVP development assistance',
        'Partnership with HEC, Ignite, UNESCO, MoST'
      ],
      image: '/assets/programs/1.jpg',
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      icon: Brain,
      title: 'NCSIET Ideas Frontier Lab',
      subtitle: 'THINK TANK',
      description: 'Tech think tank incubator to design solutions to national grand challenges through cross-disciplinary collaboration.',
      features: [
        'Smart agriculture solutions',
        'Climate resilience tech',
        'Health tech innovations',
        'Digital education platforms'
      ],
      image: '/assets/programs/2.jpg',
      gradient: 'from-purple-600 to-pink-500'
    },
    {
      icon: Globe,
      title: 'NCSIET Global Science Diplomacy Program',
      subtitle: 'INTERNATIONAL COLLABORATION',
      description: 'Joint projects with researchers from OIC, G77, BRICS, ASEAN, and Commonwealth nations.',
      features: [
        'Research exchanges',
        'Joint publications',
        'SDG innovation dialogues',
        'Global partnership networks'
      ],
      image: '/assets/programs/3.jpg',
      gradient: 'from-green-600 to-teal-500'
    },
    {
      icon: Satellite,
      title: 'NCSIET CubeSat Challenge',
      subtitle: 'SPACE TECH',
      description: 'Pakistan\'s first national nano-satellite competition for university-level STEM students.',
      features: [
        'Student-led CubeSat design',
        'Climate monitoring applications',
        'Communication tech development',
        'Partnership with SUPARCO, IEEE, Space Foundation'
      ],
      image: '/assets/programs/1.jpg',
      gradient: 'from-indigo-600 to-blue-500'
    },
    {
      icon: GraduationCap,
      title: 'NCSIET STEAM Innovation Challenge',
      subtitle: 'YOUTH EDITION',
      description: 'Science fairs reimagined with AI, climate, robotics, and biotech tracks for high school and undergrad students.',
      features: [
        'Mentorship programs',
        'Seed grants for projects',
        'National innovation expo',
        'Early frontier tech engagement'
      ],
      image: '/assets/programs/2.jpg',
      gradient: 'from-orange-600 to-red-500'
    },
    {
      icon: BookOpen,
      title: 'NCSIET Knowledge Lab',
      subtitle: 'RESEARCH & POLICY',
      description: 'Publishing hub for technology and policy briefs, emerging tech explainers, and innovation reports.',
      features: [
        'Monthly tech & policy briefs',
        'Visual PDF explainers',
        'AI ethics series',
        'Biannual Pakistan Innovation Outlook'
      ],
      image: '/assets/programs/3.jpg',
      gradient: 'from-cyan-600 to-blue-500'
    },
    {
      icon: GraduationCap,
      title: 'NCSIET Emerging Technology Academy',
      subtitle: 'CAPACITY BUILDING',
      description: 'Micro-certifications, bootcamps, and short courses in AI, Quantum, Biotech, and Space Tech.',
      features: [
        'AI for Public Policy',
        'Blockchain for Governance',
        'Synthetic Biology 101',
        'Clean Energy Transitions'
      ],
      image: '/assets/programs/1.jpg',
      gradient: 'from-pink-600 to-rose-500'
    },
    {
      icon: Users,
      title: 'NCSIET Women in Tech & Science (WITS)',
      subtitle: 'GENDER INCLUSION',
      description: 'Dedicated program for female researchers, innovators, and students in STEM fields.',
      features: [
        'Women-led innovation grants',
        'Female mentorship networks',
        'STEM outreach in underserved regions',
        'Annual WITS Awards & Science Dialogue'
      ],
      image: '/assets/programs/2.jpg',
      gradient: 'from-purple-600 to-pink-600'
    }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-8 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 text-white overflow-hidden">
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
              FLAGSHIP PROGRAMS
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Programs Driving Pakistan's Innovation Future
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            >
              From fellowships to global collaborations, our programs empower youth, bridge sectors, and catalyze technological transformation
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <ProgramCard
                key={index}
                {...program}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Join Our Programs?
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Apply for fellowships, join challenges, or partner with us to drive innovation in Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
              >
                Apply Now
              </a>
              <a
                href="/about"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
