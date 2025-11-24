'use client';

import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import WaveDivider from '@/components/generic/WaveDivider';
import { Rocket, TrendingUp, Globe, Laptop, Tent, Bird, Users, Lightbulb, Map, FileText } from 'lucide-react';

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

      // Extract numeric value
      const numericEnd = typeof end === 'string'
        ? parseInt(end.replace(/[^0-9]/g, ''))
        : end;

      const animate = () => {
        const now = Date.now();
        const remaining = Math.max(0, endTime - now);
        const progress = Math.min(1, 1 - (remaining / (duration * 1000)));

        if (progress < 1) {
          const currentCount = Math.floor(numericEnd * progress);

          // Format based on original format
          if (typeof end === 'string') {
            if (end.includes('Million')) {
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

export default function FuturePlansPage() {
  const futurePlans = [
    {
      year: '2025-2026',
      phase: 'Foundation & Launch',
      icon: Rocket,
      color: 'from-blue-600 to-cyan-500',
      initiatives: [
        {
          title: 'National Innovation & Emerging Tech Academy (NITA)',
          description: 'Hybrid academy offering certified short courses and bootcamps in AI, Quantum, Biotech, Space Tech, and Clean Energy',
          features: ['Global faculty', 'Diaspora mentors', 'Virtual labs']
        },
        {
          title: 'NCSIET LaunchPad: University Innovation Labs',
          description: 'Fully-equipped LaunchPad Labs in universities nationwide serving as real-world R&D spaces',
          features: ['BioNext labs', 'AI Frontier hubs', 'AstroLab facilities']
        },
        {
          title: 'FutureMakers: National Youth Tech Innovation Challenge',
          description: 'Pakistan\'s largest annual youth-driven innovation competition',
          features: ['AI solutions', 'Climate tech', 'Health innovations', 'Smart agriculture']
        }
      ]
    },
    {
      year: '2026-2028',
      phase: 'Expansion & Scale',
      icon: TrendingUp,
      color: 'from-purple-600 to-pink-500',
      initiatives: [
        {
          title: 'Agri+Bio Nexus Accelerator',
          description: 'Specialized accelerator for agri-tech and bio-innovation ventures',
          features: ['Food security solutions', 'Soil innovation', 'Health challenges', 'Female-led ventures']
        },
        {
          title: 'Sci-to-Startup Mentorship Exchange',
          description: 'Connecting scientific researchers with startup founders and commercialization experts',
          features: ['One-on-one mentorship', 'Cohort programs', 'Policy advisors', 'Product development']
        },
        {
          title: 'TechPolicy Talks: Dialogue Series',
          description: 'High-level national and regional policy roundtables',
          features: ['AI governance', 'Synthetic biology ethics', 'Climate innovation', 'Tech regulation']
        },
        {
          title: 'Global Research & Innovation Fellowship (GRIF)',
          description: 'Send 100+ young Pakistanis abroad annually for international fellowships',
          features: ['3-6 month programs', 'Science diplomacy', 'Emerging tech R&D', 'Innovation policy']
        }
      ]
    },
    {
      year: '2028-2030',
      phase: 'Global Integration',
      icon: Globe,
      color: 'from-green-600 to-teal-500',
      initiatives: [
        {
          title: 'Greentech for Pakistan Platform',
          description: 'Dedicated green entrepreneurship platform supporting climate solutions',
          features: ['Solar innovation', 'Agri-water tech', 'Clean energy', 'Climate Resilience Labs']
        },
        {
          title: 'National Innovation Curriculum Development Hub',
          description: 'Collaborate with HEC, TVET, and STEAM educators for future-ready curriculum',
          features: ['Emerging tech modules', 'Design thinking', 'Ethics & foresight', 'Entrepreneurship']
        },
        {
          title: 'Young Changemakers Recognition & Microgrants',
          description: 'Annual program offering national recognition and seed funding',
          features: ['AI for SDGs', 'Women in Innovation', 'Rural Science Heroes', 'Under-30 innovators']
        },
        {
          title: 'One Million Youth in Tech Campaign',
          description: 'Nationwide campaign to skill, connect, and empower 1M Pakistani youth',
          features: ['AI training', 'Blockchain', 'Biotech', 'Green tech']
        }
      ]
    }
  ];

  const expansionVision = [
    {
      title: 'SciConnect Global Exchange Platform',
      description: 'Digital portal for cross-border research, knowledge sharing, and diaspora collaboration',
      icon: Laptop
    },
    {
      title: 'Pakistan Science & Innovation Expo',
      description: 'Annual mega event showcasing youth science, university research, startups, and frontier tech',
      icon: Tent
    },
    {
      title: 'Digital Science TV / Podcast Series',
      description: 'Weekly content spotlighting national and global breakthroughs, science stories, and expert voices',
      icon: Laptop
    },
    {
      title: 'Science for Peace & Diplomacy Track',
      description: 'Position Pakistan in science diplomacy via WEF, UN, BRICS, G77, and OIC platforms',
      icon: Bird
    }
  ];

  const impactGoals = [
    { metric: '1 Million', description: 'Youth trained in emerging tech by 2030', icon: Users },
    { metric: '1,000+', description: 'Youth-led innovations funded', icon: Lightbulb },
    { metric: '50+', description: 'Policy & tech foresight briefs published', icon: FileText },
    { metric: '100+', description: 'Districts reached with science outreach', icon: Map }
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-8 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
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
              STRATEGIC ROADMAP 2025-2030
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Future Plans
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            >
              Transforming potential into performance — building Pakistan's innovation future
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              3-Phase Strategic Vision
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive roadmap to position Pakistan as a global innovation leader
            </p>
          </motion.div>

          <div className="space-y-16">
            {futurePlans.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Timeline Line */}
                {index < futurePlans.length - 1 && (
                  <div className="absolute left-1/2 top-32 bottom-0 w-1 bg-gradient-to-b from-blue-200 to-transparent transform -translate-x-1/2 hidden lg:block" />
                )}

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${phase.color} p-8 text-white`}>
                    <div className="flex items-center gap-4 mb-4">
                      <phase.icon className="w-12 h-12" strokeWidth={2} />
                      <div>
                        <div className="text-sm font-semibold opacity-90">{phase.year}</div>
                        <h3 className="text-3xl font-bold">{phase.phase}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Initiatives */}
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      {phase.initiatives.map((initiative, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="border-l-4 border-blue-500 pl-6 py-2"
                        >
                          <h4 className="text-xl font-bold text-gray-900 mb-3">{initiative.title}</h4>
                          <p className="text-gray-600 mb-4">{initiative.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {initiative.features.map((feature, featureIdx) => (
                              <span
                                key={featureIdx}
                                className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expansion Vision 2026-2028 */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Expansion Vision (2026-2028)
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expansionVision.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-3xl text-center"
              >
                <div className="mb-4 flex justify-center">
                  <item.icon className="w-12 h-12 text-blue-600" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Goals */}
      <section className="relative bg-gray-50 overflow-hidden">
        {/* Top Wave Divider */}
        <WaveDivider position="top" color="gray-dark" />

        <div className="py-20 px-8 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              By 2030: National Impact Goals
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactGoals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white/5 backdrop-blur-sm p-6 rounded-3xl border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="mb-4 flex justify-center">
                  <goal.icon className="w-16 h-16 text-white" strokeWidth={2} />
                </div>
                <div className="text-5xl font-bold mb-3">
                  <ImpactCounter end={goal.metric} duration={2.5} />
                </div>
                <p className="text-white/90">{goal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
        </div>

        {/* Bottom Wave Divider */}
        <WaveDivider position="bottom" color="gray-dark" />
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-cyan-500 to-blue-600 text-white">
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
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved"
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
              >
                Get Involved
              </a>
              <a
                href="/programs"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
