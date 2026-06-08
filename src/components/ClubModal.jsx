import { useEffect } from 'react';
import { getQrCodeUrl } from '../utils/helpers';

export default function ClubModal({ club, onClose }) {
  useEffect(() => {
    if (!club) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, club]);

  if (!club) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-it-blue/40 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header gradient strip */}
        <div className="h-2 w-full bg-it-green" />

        <div className="p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-it-blue transition-all"
          >
            ✕
          </button>

          {/* Club header */}
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-it-blue flex items-center justify-center text-4xl shadow-xl shadow-it-blue/20">
              {club.emoji}
            </div>
            <div>
              <h2 className="text-3xl font-black text-it-blue mb-1">{club.name}</h2>
              <p className="text-sm font-bold text-it-mauve">
                {club.membres} membres passionnés
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-8 leading-relaxed font-medium text-lg italic">"{club.description}"</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* Objectif */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <h3 className="text-xs font-black text-it-blue uppercase tracking-widest mb-3">
                  Objectif
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-bold">{club.objectif}</p>
              </div>

              {/* Activités */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <h3 className="text-xs font-black text-it-blue uppercase tracking-widest mb-4">
                  Activités principales
                </h3>
                <ul className="space-y-3">
                  {club.activites.map((act) => (
                    <li key={act} className="flex items-center gap-3 text-sm text-gray-700 font-bold">
                      <span className="w-2 h-2 rounded-full bg-it-green flex-shrink-0" />
                      {act}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Horaire & Lieu */}
              <div className="bg-it-blue border border-it-blue rounded-2xl p-6 space-y-3 text-white shadow-lg shadow-it-blue/10">
                <div className="flex items-center gap-3 font-bold">
                  <span className="text-xl">🕐</span>
                  <span className="text-sm">{club.horaire}</span>
                </div>
                <div className="flex items-center gap-3 font-bold">
                  <span className="text-xl">📍</span>
                  <span className="text-sm">{club.lieu}</span>
                </div>
              </div>
            </div>

            {/* QR Code panel */}
            <div className="flex flex-col items-center justify-center bg-gray-50 border border-gray-100 rounded-2xl p-8 gap-6">
              <h3 className="text-xs font-black text-it-blue uppercase tracking-widest">
                REJOINDRE LE CLUB
              </h3>
              <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
                <img
                  src={getQrCodeUrl(club.formLink, 160)}
                  alt="QR Code"
                  width={160}
                  height={160}
                  className="rounded-lg"
                />
              </div>
              <a
                href={club.formLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-4 rounded-xl bg-it-green text-it-blue font-black text-sm hover:brightness-105 transition-all shadow-lg shadow-it-green/20 uppercase tracking-widest"
              >
                Formulaire d'inscription
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}