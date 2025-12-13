import Hero from '@/components/Hero';
import LoopingStrip from '@/components/sections/LoopingStrip';
import { Lightbulb, Users, Building, Globe, Microscope, Zap, Sprout, Rocket, Code, Scale, UsersRound, Smartphone } from 'lucide-react';

export default function Home() {
  return (
    <main className="w-full bg-white overflow-x-hidden">
      <Hero />

      <div className="bg-white py-8">
        <LoopingStrip/>
      </div>

      {/* Tagline Section */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Opening Quote */}
            <svg className="absolute left-0 top-0 w-16 h-16 text-green-600 transform scale-x-[-1] scale-y-[-1]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
            </svg>

            <p className="text-xl md:text-2xl text-gray-900 leading-relaxed font-medium text-center px-20">
              A unified national platform connecting Pakistan&apos;s scientists, innovators, youth, freelancers, policymakers, and global partners to accelerate the transition towards a <span className="text-green-600 font-bold">knowledge-based, technology-driven economy</span>.
            </p>

            {/* Closing Quote */}
            <svg className="absolute right-0 bottom-0 w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Why NCSIET Matters */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why NCSIET Matters
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Pakistan stands at a defining moment. While global economies advance into an era shaped by AI, biotechnology, quantum technologies, clean energy, and space innovation, Pakistan&apos;s scientific and innovation landscape remains fragmented and under-connected.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              NCSIET is created to break these silos, establish a coordinated national innovation architecture, and ensure that Pakistan does not fall behind in the Fourth Industrial Revolution.
            </p>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                NCSIET provides Pakistan with what has long been missing:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">A national hub that unites science, innovation, and emerging technologies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">A platform for youth and freelancers to transition into high-value innovation roles.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">A bridge between government, academia, startups, industry, and donors.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">A policy and foresight institute preparing Pakistan for future technologies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700">A global connector ensuring Pakistan&apos;s active participation in global science and technology alliances.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Priority Focus Areas */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
              PRIORITY FOCUS AREAS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Strategic Domains
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Artificial Intelligence & Emerging Technologies' },
              { icon: Microscope, title: 'Biotechnology & Health Innovation' },
              { icon: Sprout, title: 'Climate & Clean Energy Tech' },
              { icon: Rocket, title: 'Space & Frontier Technologies' },
              { icon: Code, title: 'Freelancing, Digital Skills & Youth Talent' },
              { icon: Scale, title: 'Science Policy & Foresight' },
              { icon: UsersRound, title: 'Women in Science & Innovation' },
              { icon: Smartphone, title: 'Inclusive STEM & regional innovation programs' }
            ].map((area, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-4 mx-auto">
                  <area.icon className="w-6 h-6 text-green-600" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{area.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NCSIET 2030 Goals */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-800 to-emerald-900 text-white mb-30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 rounded-full border-2 border-white/50 text-white text-sm font-medium tracking-wider backdrop-blur-sm bg-white/10 mb-6">
              VISION 2030
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              NCSIET 2030 Goals
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              By 2030, NCSIET aims to:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, number: '1 Million', label: 'Youth trained in emerging technologies' },
              { icon: Lightbulb, number: '1,000+', label: 'Youth-led innovations & startups funded' },
              { icon: Scale, number: '50+', label: 'National foresight & policy briefs published' },
              { icon: Globe, number: '100', label: 'Districts reached with science outreach' },
              { icon: Building, number: '20+', label: 'LaunchPad Innovation Labs in universities' },
              { icon: Globe, number: '15+', label: 'Global research & innovation MOUs signed' }
            ].map((goal, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <goal.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <div className="text-4xl font-bold text-white mb-3">{goal.number}</div>
                <p className="text-white/90 leading-relaxed">{goal.label}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/future-plans"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg"
            >
              Explore Our Roadmap
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
