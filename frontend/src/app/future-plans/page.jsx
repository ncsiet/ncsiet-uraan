'use client';

import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Rocket, TrendingUp, Globe, Microscope, Lightbulb, Cpu, Users, Building, Handshake } from 'lucide-react';

// Animated counter component for impact goals
const ImpactCounter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const startTime = Date.now();
      const endTime = startTime + (duration * 1000);

      const numericEnd = typeof end === 'string'
        ? parseInt(end.replace(/[^0-9]/g, ''))
        : end;

      const animate = () => {
        const now = Date.now();
        const remaining = Math.max(0, endTime - now);
        const progress = Math.min(1, 1 - (remaining / (duration * 1000)));

        if (progress < 1) {
          const currentCount = Math.floor(numericEnd * progress);

          if (typeof end === 'string') {
            if (end.includes('Million') || end.includes('million')) {
              setCount(`${Math.max(0, Math.floor(currentCount / 1000000))} Million`);
            } else if (end.includes('+')) {
              setCount(`${currentCount.toLocaleString()}+`);
            } else if (end.includes(',')) {
              setCount(currentCount.toLocaleString());
            } else {
              setCount(currentCount.toString());
            }
          } else {
            setCount(currentCount.toString());
          }

          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, hasAnimated, end, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Vision2030Page() {
  const contributions = [
    {
      title: 'Science for National Needs',
      description: 'Strengthening research in agriculture, climate, health, water, and energy. Enabling research translation for real-world application.',
      icon: Microscope
    },
    {
      title: 'Innovation & Economic Growth',
      description: 'Commercialization pathways, startup acceleration, innovation grants, IP support.',
      icon: Lightbulb
    },
    {
      title: 'Emerging Technologies for Competitiveness',
      description: 'AI, biotech, quantum, clean energy, space, robotics—Pakistan\'s future growth sectors.',
      icon: Cpu
    },
    {
      title: 'Youth Empowerment',
      description: 'Pathways for scientists, freelancers, and innovators to join Pakistan\'s innovation economy.',
      icon: Users
    },
    {
      title: 'Digital & Gender Inclusion',
      description: 'National programs for underserved communities, rural regions, and women in STEM.',
      icon: Building
    },
    {
      title: 'Science Diplomacy & Global Integration',
      description: 'MoUs, exchange programs, global mentoring, and multilateral research partnerships.',
      icon: Handshake
    }
  ];

  const roadmap = [
    {
      phase: 'Phase 1: Launch & National Footprint',
      year: '2025–2026',
      icon: Rocket,
      color: 'from-green-600 to-emerald-500',
      items: [
        'Institutional setup, governance, board formation',
        'Launch of flagship programs & partnerships',
        'National Innovation Mapping',
        'Establish sectoral working groups'
      ]
    },
    {
      phase: 'Phase 2: Ecosystem Strengthening',
      year: '2026–2028',
      icon: TrendingUp,
      color: 'from-emerald-600 to-teal-500',
      items: [
        'Establish NITA & LaunchPad University Labs',
        'Expand programs into all provinces',
        'Initiate cross-border research & donor-funded initiatives',
        'Launch global research fellowships (GRIF)'
      ]
    },
    {
      phase: 'Phase 3: Global Positioning',
      year: '2028–2030',
      icon: Globe,
      color: 'from-teal-600 to-green-500',
      items: [
        'Pakistan Science & Innovation Expo',
        'Joint international research centers',
        'Diaspora science exchange platform',
        '50+ foresight & policy outputs shaping national STI strategy'
      ]
    }
  ];

  const targets = [
    { metric: '1,000,000', description: 'Youth trained in emerging technologies', icon: Users },
    { metric: '1,000+', description: 'Innovations and startups funded', icon: Lightbulb },
    { metric: '50+', description: 'Foresight & policy briefs published', icon: Microscope },
    { metric: '20+', description: 'Innovation labs launched nationwide', icon: Building },
    { metric: '100', description: 'Districts reached with science outreach', icon: Globe },
    { metric: '15+', description: 'Global partnerships formed', icon: Handshake }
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
              STRATEGIC ROADMAP
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Vision 2030
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            >
              Our Contribution to Pakistan's Development
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contributions */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Contribution to Pakistan's Development
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {contributions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-6 mx-auto">
                  <item.icon className="w-7 h-7 text-green-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Roadmap */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              NCSIET 2030 Strategic Roadmap
            </h2>
          </motion.div>

          <div className="relative pl-8 md:pl-16">
            {/* Vertical Timeline Line */}
            <div className="absolute left-4 md:left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-green-500 via-emerald-500 to-teal-500"></div>

            <div className="space-y-8">
              {roadmap.map((phase, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[1.625rem] md:-left-[2.625rem] top-12 w-6 h-6 rounded-full bg-white border-4 border-green-500 shadow-lg z-10"></div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-gray-50 rounded-3xl overflow-hidden shadow-lg"
                  >
                    <div className={`bg-gradient-to-r ${phase.color} p-6 text-white`}>
                      <div className="flex items-center gap-4">
                        <phase.icon className="w-10 h-10" strokeWidth={2} />
                        <div>
                          <div className="text-sm font-semibold opacity-90">{phase.year}</div>
                          <h3 className="text-2xl font-bold">{phase.phase}</h3>
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <ul className="space-y-4">
                        {phase.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2030 National Targets */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-800 to-emerald-900 text-white mb-30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              2030 National Targets
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {targets.map((target, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="mb-4 flex justify-center">
                  <target.icon className="w-12 h-12 text-white" strokeWidth={2} />
                </div>
                <div className="text-4xl font-bold mb-3">
                  <ImpactCounter end={target.metric} duration={2.5} />
                </div>
                <p className="text-white/90">{target.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-600 to-emerald-700 text-white mb-30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Be Part of This Journey
            </h2>
            <p className="text-xl mb-10 text-white/90">
              Join us in building Pakistan's science and innovation future
            </p>
            <div className="flex justify-center">
              <a
                href="/about"
                className="px-8 py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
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
