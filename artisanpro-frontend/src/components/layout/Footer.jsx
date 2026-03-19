import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark-bg text-white">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 0L4 4m5.121 5.121L4 9" />
                </svg>
              </div>
              <span className="text-base font-bold">ArtisanPro</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              La plateforme digitale des artisans marocains de confiance.
            </p>
          </div>

          {/* Product */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Produit</p>
            <ul className="space-y-2.5">
              {['Fonctionnalités', 'Marketplace', 'Tarifs', 'Témoignages'].map(link => (
                <li key={link}>
                  <Link to="/" className="text-sm text-gray-300 hover:text-white transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Entreprise</p>
            <ul className="space-y-2.5">
              {['À propos', 'Blog', 'Carrières', 'Contact'].map(link => (
                <li key={link}>
                  <Link to="/" className="text-sm text-gray-300 hover:text-white transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Support</p>
            <ul className="space-y-2.5">
              {['Guide d\'utilisation', 'Sécurité', 'Documentation', 'Communauté'].map(link => (
                <li key={link}>
                  <Link to="/" className="text-sm text-gray-300 hover:text-white transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            © 2024 ArtisanPro. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-500">
            Propulsé par CMC Beni Mellal — Développement Digital
          </p>
        </div>
      </div>
    </footer>
  );
}
