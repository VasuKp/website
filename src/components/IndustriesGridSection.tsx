import React from 'react';
import educationImg from '../assets/grid/education.png';
import telecomImg from '../assets/grid/telecomuunication.png';
import governmentImg from '../assets/grid/goverment.png';
import healthcareImg from '../assets/grid/Healthcare & medical.png';

const industries = [
  {
    image: educationImg,
    title: 'Education',
    stat: '4,484',
    unit: 'attacks',
    desc: (
      <>
        Educational institutions were the hardest hit, largely due to their broad attack surface, <span className="font-semibold text-white">limited cybersecurity funding</span>, and <span className="font-semibold text-white">high volume of personally identifiable information (PII)</span>.
      </>
    ),
  },
  {
    image: telecomImg,
    title: 'Telecommunications',
    stat: '2,664',
    unit: 'attacks',
    desc: (
      <>
        The telecommunications industry plays a critical role in <span className="font-semibold text-white">global connectivity</span>, making it an attractive target for threat actors aiming to disrupt essential services.
      </>
    ),
  },
  {
    image: governmentImg,
    title: 'Government',
    stat: '2,678',
    unit: 'attacks',
    desc: (
      <>
        Government agencies hold vast amounts of sensitive citizen data and critical national infrastructure. Their high-profile nature and <span className="font-semibold text-white">geopolitical significance</span> make them constant targets.
      </>
    ),
  },
  {
    image: healthcareImg,
    title: 'Healthcare & Medical',
    stat: '2,430',
    unit: 'attacks',
    desc: (
      <>
        The healthcare sector continues to face significant cyber risk due to the value of <span className="font-semibold text-white">electronic health records (EHRs)</span> and operational <span className="font-semibold text-white">dependency on interconnected medical devices</span>.
      </>
    ),
  },
];

const IndustriesGridSection = () => {
  return (
    <section className="w-full bg-black py-16 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Row - Asymmetric */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Grid - 66% width (2/3) */}
            <div className="lg:col-span-2 group relative">
              <div className="relative rounded-xl p-8 h-full flex flex-col lg:flex-row justify-between hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300">
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{industries[0].title}</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-red-400">{industries[0].stat}</span>
                    <span className="text-sm text-gray-400 font-medium">{industries[0].unit}</span>
                  </div>
                  <div className="text-gray-400 text-base leading-relaxed mb-6">{industries[0].desc}</div>
                  <a href="#" className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors mt-auto">Learn more →</a>
                </div>
              </div>
            </div>
            {/* Right Grid - 33% width (1/3) */}
            <div className="group relative flex flex-col h-full">
              <div className="relative rounded-xl p-6 h-full flex flex-col justify-between hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{industries[1].title}</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-red-400">{industries[1].stat}</span>
                    <span className="text-xs text-gray-400 font-medium">{industries[1].unit}</span>
                  </div>
                  <div className="text-gray-400 text-sm leading-relaxed mb-4">{industries[1].desc}</div>
                </div>
              </div>
            </div>
          </div>
          {/* Bottom Row - Equal split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.slice(2).map((industry, idx) => (
              <div key={idx} className="group relative flex flex-col h-full">
                <div className="relative rounded-xl p-6 h-full flex flex-col justify-between hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{industry.title}</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-2xl font-bold text-red-400">{industry.stat}</span>
                      <span className="text-xs text-gray-400 font-medium">{industry.unit}</span>
                    </div>
                    <div className="text-gray-400 text-sm leading-relaxed mb-4">{industry.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesGridSection;