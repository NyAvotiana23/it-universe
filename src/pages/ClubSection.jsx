import { useState } from 'react';
import { CLUBS } from '../constants/clubs';
import ClubModal from '../components/ClubModal';
import { getQrCodeUrl } from '../utils/helpers';

export default function ClubsSection() {
  const [selectedClub, setSelectedClub] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'

  return (
    <section id="clubs" className="relative py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-it-blue/5 border border-it-blue/10 text-sm text-it-blue/70 mb-6 font-bold">
            COMMUNAUTÉ ÉTUDIANTE
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-it-blue mb-4 tracking-tight">
            Nos <span className="text-it-green">Clubs</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg font-medium">
            Découvrez les différentes activités et rejoignez une communauté passionnée.
          </p>
        </div>

        {/* View toggle */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-gray-100 border border-gray-200 rounded-full p-1 gap-1">
            {[
              { id: 'table', label: '≡ Tableau' },
              { id: 'cards', label: '⊞ Cartes' },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                  viewMode === mode.id
                    ? 'bg-it-blue text-white shadow-lg'
                    : 'text-gray-500 hover:text-it-blue'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* TABLE VIEW */}
        {viewMode === 'table' && (
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-it-blue border-b border-it-blue text-white">
                  <th className="text-left px-6 py-5 uppercase tracking-widest text-xs font-black">
                    Club
                  </th>
                  <th className="text-left px-6 py-5 uppercase tracking-widest text-xs font-black hidden lg:table-cell">
                    Description
                  </th>
                  <th className="text-left px-6 py-5 uppercase tracking-widest text-xs font-black hidden md:table-cell">
                    Heure &amp; Lieu
                  </th>
                  <th className="text-center px-6 py-5 uppercase tracking-widest text-xs font-black">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {CLUBS.map((club) => (
                  <tr
                    key={club.id}
                    className="group hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
                    onClick={() => setSelectedClub(club)}
                  >
                    {/* Name */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-it-green/20 flex items-center justify-center text-2xl flex-shrink-0 border border-it-green/30">
                          {club.emoji}
                        </div>
                        <div>
                          <div className="font-black text-it-blue text-base">
                            {club.name}
                          </div>
                          <div className="text-xs font-bold text-it-mauve">{club.membres} membres</div>
                        </div>
                      </div>
                    </td>
                    {/* Description */}
                    <td className="px-6 py-5 hidden lg:table-cell max-w-xs">
                      <p className="text-gray-600 line-clamp-2 leading-relaxed">
                        {club.description}
                      </p>
                    </td>
                    {/* Horaire */}
                    <td className="px-6 py-5 hidden md:table-cell">
                      <div className="text-gray-700 font-bold">{club.horaire}</div>
                      <div className="text-gray-400 text-xs">{club.lieu}</div>
                    </td>
                    {/* Join */}
                    <td className="px-6 py-5 text-center">
                      <button
                        className="px-5 py-2 rounded-full bg-it-green text-it-blue font-black text-xs hover:brightness-105 transition-all shadow-md shadow-it-green/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(club.formLink, '_blank');
                        }}
                      >
                        REJOINDRE
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CARDS VIEW */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLUBS.map((club) => (
              <div
                key={club.id}
                className="group relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-it-green transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedClub(club)}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-it-blue flex items-center justify-center text-3xl shadow-lg shadow-it-blue/20">
                    {club.emoji}
                  </div>
                  <div className="px-4 py-1.5 rounded-full bg-it-green/20 text-it-blue text-xs font-black border border-it-green/30">
                    {club.membres} MEMBRES
                  </div>
                </div>
                <h3 className="text-2xl font-black text-it-blue mb-3">{club.name}</h3>
                <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed font-medium">
                  {club.description}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {club.horaire}
                  </div>
                  <span className="text-it-green font-black text-sm group-hover:translate-x-1 transition-transform">
                    VOIR PLUS →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedClub && (
        <ClubModal club={selectedClub} onClose={() => setSelectedClub(null)} />
      )}
    </section>
  );
}