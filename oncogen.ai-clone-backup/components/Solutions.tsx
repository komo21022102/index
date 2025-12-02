import React from 'react';

const SOLUTIONS_DATA = [
  {
    image: '/solution-1.png',
    title: 'Precision Language\nModels',
  },
  {
    image: '/solution-2.png',
    title: 'Agentic AI\nTechnology',
  },
  {
    image: '/solution-3.png',
    title: 'Deep Medical Record\nIntegration',
  },
  {
    image: '/solution-4.png',
    title: 'Radiology Imaging\nAssistance',
  },
  {
    image: '/solution-5.png',
    title: 'Clinical Decision\nSupport (CDS)',
  },
  {
    image: '/solution-6.png',
    title: 'Patient-Care Relationship\nMaintenance',
  },
];

export const Solutions: React.FC = () => {
  return (
    <section className="py-24 bg-cyan-50/50 relative overflow-hidden">
      {/* Gradient Background Image - Left aligned, behind content */}
      <div
        className="absolute left-0 top-0 w-full h-full pointer-events-none"
        style={{
          backgroundImage: 'url(/solutions-gradient-bg.png)',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain',
          opacity: 0.4,
          zIndex: 0,
        }}
      />

      <div className="max-w-6xl mx-auto px-6 text-center relative" style={{ zIndex: 10 }}>
        {/* Title Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="py-8 px-12">
            <div className="flex items-center justify-center gap-2 text-brand-cyan mb-6">
              <span className="text-2xl font-light" style={{ fontFamily: 'North, sans-serif' }}>&gt;</span>
              <h2
                className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight uppercase"
                style={{ fontFamily: 'North, sans-serif' }}
              >
                Our <span className="text-cyan-400">Solutions</span>
              </h2>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Reimagining Cancer Care With Intelligence And Empathy.<br />
              Powered By Agentic AI, We Deliver Three Core Solutions To Solve Real<br />
              Bottlenecks In Cancer Care: Delayed Decisions, Fragmented Workflows,<br />
              And Information Gaps.
            </p>
          </div>
        </div>

        {/* Icons Grid - 2 rows of 3 */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-x-16 gap-y-12">
            {SOLUTIONS_DATA.map((solution, index) => (
              <div key={index} className="flex flex-col items-center group cursor-default">
                {/* Icon Image */}
                <div className="mb-6 transition-transform duration-300 group-hover:-translate-y-2">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-[153px] h-auto"
                    style={{ maxWidth: '153px' }}
                  />
                </div>
                {/* Title */}
                <h3
                  className="text-brand-dark font-bold text-sm leading-tight whitespace-pre-line"
                  style={{ fontFamily: 'North, sans-serif' }}
                >
                  {solution.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
