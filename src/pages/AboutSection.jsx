import { CONCEPT_CARDS, OBJECTIVES, SITE } from '../constants/site';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-it-blue/5 border border-it-blue/10 text-sm text-it-blue/70 mb-6 font-bold">
            NOTRE IDENTITÉ
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-it-blue mb-4 tracking-tight">
            À <span className="text-it-green">propos</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed font-medium">
            {SITE.university} &amp; {SITE.college} réunis sous une même bannière éducative et culturelle.
          </p>
        </div>

        {/* Concept Cards */}
        <div className="mb-20">
          <h3 className="text-center text-xs font-black text-it-mauve uppercase tracking-widest mb-10">
            Le Concept
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {CONCEPT_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative bg-white border border-gray-200 rounded-3xl p-8 hover:border-it-green transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative z-10">
                  <div className="text-4xl mb-6 bg-gray-100 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-it-green/20 transition-colors">
                    {card.icon}
                  </div>
                  <h4 className="font-black text-it-blue text-xl mb-3">{card.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex-1 h-px bg-gray-100" />
          <div className="w-3 h-3 rounded-full bg-it-green" />
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Objectives */}
        <div>
          <h3 className="text-center text-xs font-black text-it-mauve uppercase tracking-widest mb-10">
            Nos objectifs
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {OBJECTIVES.map((obj) => (
              <div
                key={obj.number}
                className="flex gap-6 bg-gray-50 border border-gray-100 rounded-3xl p-8 hover:border-it-blue transition-all duration-300 group hover:shadow-xl"
              >
                {/* Number */}
                <div className="flex-shrink-0">
                  <span className="text-5xl font-black text-it-green/40 group-hover:text-it-green transition-colors leading-none">
                    {obj.number}
                  </span>
                </div>
                <div>
                  <h4 className="font-black text-it-blue text-lg mb-2">
                    {obj.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{obj.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values bar */}
        <div className="mt-20 flex flex-wrap justify-center gap-4">
          {['Excellence', 'Créativité', 'Solidarité', 'Innovation', 'Appartenance'].map((val) => (
            <div
              key={val}
              className="px-6 py-2 rounded-full bg-it-blue text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-it-blue/20"
            >
              {val}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}