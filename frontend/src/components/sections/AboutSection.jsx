'use client';

import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="pb-16 px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            What is <span className="text-green-600">NCSIET-PK</span>?
          </h2>
          <p className="text-gray-600 text-lg">
            The National Center for Science, Innovation & Emerging Technologies Pakistan
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* National Institution */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">National Institution</h3>
            <p className="text-gray-700 leading-relaxed">
              NCSIET-PK is envisioned as a <strong className="text-green-600">non-profit, national-level institution</strong> that will serve as Pakistan's premier platform for science, innovation, and emerging technologies.
            </p>
          </div>

          {/* Hybrid Platform */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Hybrid Platform</h3>
            <p className="text-gray-700 leading-relaxed">
              We operate as a <strong className="text-green-600">hybrid think tank, innovation hub, and collaboration platform</strong> — bringing together scientists, startups, policymakers, and global partners.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To catalyze Pakistan's transition into a <strong className="text-green-600">knowledge-based economy</strong> through science-driven innovation and national collaboration.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To serve as a <strong className="text-green-600">strategic hub</strong> for fostering scientific excellence, enabling innovation ecosystems, and engaging global partners.
            </p>
          </div>
        </div>

        {/* Core Functions */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Our 4 Core Functions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Convene', desc: 'Scientists & stakeholders' },
              { title: 'Collaborate', desc: 'Across sectors' },
              { title: 'Catalyze', desc: 'Innovation & tech' },
              { title: 'Champion', desc: 'Pakistani excellence' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto mb-2 font-bold text-lg">
                  {index + 1}
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* <div className="text-center">
          <a
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            Learn More About Us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default AboutSection;
