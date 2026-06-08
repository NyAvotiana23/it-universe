import { SITE, NAV_LINKS } from '../constants/site';
import { scrollToSection } from '../utils/helpers';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-it-blue border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 group mb-6"
            >
              <span className="text-2xl">🪐</span>
              <span className="font-bold text-xl tracking-tight">
                <span className="text-white">IT</span>
                <span className="text-it-green"> Universe</span>
              </span>
            </button>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {SITE.description}
            </p>
            <div className="flex gap-4">
              {Object.entries(SITE.socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-it-green hover:text-it-blue transition-all duration-300 border border-white/10"
                  aria-label={platform}
                >
                  <span className="capitalize text-xs font-bold">{platform[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-white/60 hover:text-it-green text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <span className="text-white/60 text-sm">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-lg">📧</span>
                <a href={`mailto:${SITE.email}`} className="text-white/60 hover:text-it-green text-sm transition-colors">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-lg">📞</span>
                <a href={`tel:${SITE.phone}`} className="text-white/60 hover:text-it-green text-sm transition-colors">
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Appartenance */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Établissements</h4>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-white font-bold text-sm mb-1">{SITE.university}</div>
                <div className="text-white/40 text-xs">Excellence Académique</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-white font-bold text-sm mb-1">{SITE.college}</div>
                <div className="text-white/40 text-xs">Innovation & Pratique</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © {currentYear} {SITE.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">Confidentialité</a>
            <a href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
