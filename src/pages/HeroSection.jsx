import { SITE } from '../constants/site';
import { CLUBS } from '../constants/clubs';
import { scrollToSection } from '../utils/helpers';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-24 bg-white"
    >
      {/* Subtle geometric background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-it-yellow blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-it-green blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-it-blue/5 border border-it-blue/10 text-sm text-it-blue/70 mb-8 font-medium">
          <span className="w-2 h-2 rounded-full bg-it-green animate-pulse" />
          {SITE.university} &amp; {SITE.college}
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-none text-it-blue">
          IT
          <br />
          <span className="text-it-green">UNIVERSE</span>
        </h1>

        <p className="text-lg md:text-xl text-it-mauve font-bold tracking-[0.2em] uppercase mb-8">
          {SITE.tagline}
        </p>

        <p className="max-w-2xl mx-auto text-gray-600 text-base md:text-lg leading-relaxed mb-12">
          En uniformisant les différentes sections, l&apos;établissement renforce la cohésion sociale
          et l&apos;esprit d&apos;appartenance, tout en garantissant que chaque club partage les
          mêmes valeurs fondamentales de l&apos;institution.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16">
          {[
            { label: 'Clubs actifs', value: '7' },
            { label: 'Étudiants membres', value: '391+' },
            { label: 'Établissements', value: '2' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-black text-it-blue">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-gray-400 mt-1 tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('clubs')}
            className="px-10 py-4 rounded-full bg-it-green text-it-blue font-black text-base hover:brightness-105 hover:scale-105 transition-all duration-300 shadow-xl shadow-it-green/20"
          >
            Explorer les clubs →
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="px-10 py-4 rounded-full bg-white border-2 border-it-blue text-it-blue font-bold text-base hover:bg-it-blue hover:text-white transition-all duration-300"
          >
            Notre concept
          </button>
        </div>
      </div>
    </section>
  );
}