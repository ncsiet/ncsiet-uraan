import Hero from '@/components/Hero';
import AboutSection from '@/components/sections/AboutSection';
import StatsSection from '@/components/sections/StatsSection';
import Card from '@/components/generic/Card';
import LoopingStrip from '@/components/sections/LoopingStrip';

export default function Home() {
  const focusAreasPreview = [
    {
      image: '/assets/home/1.jpg',
      category: 'EMERGING TECH & AI',
      title: 'Artificial Intelligence for Development',
      description: 'AI for development (AI4D), ethical AI, national talent pipeline and innovation ecosystems.',
      categoryColor: 'text-blue-600',
      link: '/focus-areas'
    },
    {
      image: '/assets/home/2.jpg',
      category: 'BIOTECH & HEALTH',
      title: 'Biotechnology Innovation',
      description: 'Genomics, bioinformatics, pandemic preparedness and health innovation policy.',
      categoryColor: 'text-purple-600',
      link: '/focus-areas'
    },
    {
      image: '/assets/home/3.jpg',
      category: 'CLIMATE & CLEAN ENERGY',
      title: 'Green Technology Solutions',
      description: 'Agri-tech, decarbonization R&D, water-tech, and circular economy initiatives.',
      categoryColor: 'text-green-600',
      link: '/focus-areas'
    }
  ];

  return (
    <main className="w-full bg-white overflow-x-hidden">
      <Hero />

      <div className="bg-white py-8">
        <LoopingStrip/>
      </div>

      <AboutSection />

      <StatsSection />

      {/* Focus Areas Preview */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4">
            OUR FOCUS AREAS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Driving Innovation Across Sectors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From AI to clean energy, we&apos;re building Pakistan&apos;s future across key technology domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreasPreview.map((card, index) => (
            <Card
              key={index}
              image={card.image}
              category={card.category}
              title={card.title}
              description={card.description}
              categoryColor={card.categoryColor}
              link={card.link}
              index={index}
            />
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <a
            href="/focus-areas"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-green-600 transition-colors"
          >
            Explore All Focus Areas
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div> */}
      </section>
    </main>
  );
}
