import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

const problems = [
  {
    icon: '📋',
    title: 'Gestion manuelle',
    desc: 'Pas de suivi structuré des clients et projets dans un outil numérique adapté.',
  },
  {
    icon: '📊',
    title: 'Suivi chaotique',
    desc: 'Difficultés pour suivre l\'avancement des travaux et les délais avec précision.',
  },
  {
    icon: '💳',
    title: 'Crédit informel',
    desc: 'Aucun système pour enregistrer et suivre les ventes à crédit et paiements.',
  },
  {
    icon: '👁️',
    title: 'Pas de visibilité',
    desc: 'Manque d\'espace en ligne pour vendre les outils et toucher de nouveaux clients.',
  },
];

const features = [
  {
    icon: '🔨',
    title: 'Gestion Projets',
    desc: 'Gérez vos chantiers, suivez l\'avancement et informez vos clients en temps réel.',
  },
  {
    icon: '🛒',
    title: 'Marketplace Outils',
    desc: 'Achetez, vendez ou louez des outils professionnels entre artisans et clients.',
  },
  {
    icon: '💰',
    title: 'Suivi Crédits',
    desc: 'Enregistrez une vente à crédit et gérez automatiquement le calendrier de paiement.',
  },
  {
    icon: '💬',
    title: 'Messagerie',
    desc: 'Communiquez avec vos clients et artisans directement depuis la plateforme.',
  },
  {
    icon: '🔔',
    title: 'Notifications',
    desc: 'Recevez des alertes en temps réel pour les paiements, projets et messages.',
  },
  {
    icon: '📈',
    title: 'Tableau de bord',
    desc: 'Analysez votre activité avec des statistiques claires pour prendre de meilleures décisions.',
  },
];

const steps = [
  { num: '01', title: 'Créer un compte', desc: 'Inscrivez-vous gratuitement en quelques minutes avec vos informations professionnelles.' },
  { num: '02', title: 'Configurer votre profil', desc: 'Ajoutez votre spécialité, biographie et photo pour mettre en valeur votre expertise.' },
  { num: '03', title: 'Gérer vos activités', desc: 'Lancez votre premier projet, publiez vos outils et suivez vos crédits facilement.' },
];

const benefits = [
  {
    role: 'Artisan',
    icon: '🔧',
    highlight: true,
    items: ['Visibilité accrue sur le marché', 'Gestion digitale de vos projets', 'Suivi précis de vos encaissements', 'Réduction des impayés'],
  },
  {
    role: 'Client',
    icon: '👤',
    highlight: false,
    items: ['Trouvez des artisans qualifiés et vérifiés', 'Suivez vos projets en transparence', 'Gérez vos paiements facilement', 'Accès au catalogue outillage'],
  },
  {
    role: 'Partenaire',
    icon: '🤝',
    highlight: false,
    items: ['Établissez des accords de revenue', 'Gérez vos fiches clients centralisées', 'Suivez les paiements et marges', 'Impact social positif'],
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border-custom">
        <div className="max-w-6xl mx-auto px-8 h-[70px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 0L4 4m5.121 5.121L4 9" />
              </svg>
            </div>
            <span className="text-lg font-bold text-text-primary">ArtisanPro</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">
              Connexion
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#155a60] transition-colors"
            >
              S&apos;inscrire
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <section className="bg-bg py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Left col */}
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-light text-primary text-xs font-semibold rounded-badge mb-5">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Plateforme digitale pour artisans marocains
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
                Gérez votre activité.<br />
                <span className="text-primary">Développez votre</span><br />
                réputation.
              </h1>
              <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-lg">
                La plateforme tout-en-un pour les artisans : gestion de projets, marketplace et suivi des crédits. Simple, intuitif et conçu pour des clients comme vous.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link
                  to="/register"
                  className="px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#155a60] transition-colors shadow-sm"
                >
                  Je suis Artisan
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg border border-primary hover:bg-primary-light transition-colors"
                >
                  Je suis Client
                </Link>
              </div>
              <div className="flex items-center gap-6">
                {['Gratuit', 'Sécurisé', 'Sans installation'].map(badge => (
                  <div key={badge} className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Right col — dashboard mockup */}
            <div className="lg:col-span-2 flex justify-center">
              <div className="w-full max-w-sm bg-white rounded-2xl shadow-[0_20px_60px_rgba(27,107,114,0.15)] border border-border-custom p-5 rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879" />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-text-primary">ArtisanPro</span>
                </div>
                <div className="bg-gradient-to-br from-primary to-dark-bg rounded-xl p-4 mb-4 text-white">
                  <p className="text-xs font-semibold opacity-70 mb-1">Tableau de bord</p>
                  <p className="text-lg font-bold">Bonjour, Ahmed 👋</p>
                  <p className="text-xs opacity-70 mt-1">Menuisier Ébéniste</p>
                  <div className="flex gap-2 mt-3">
                    {['5 Projets', '3 Crédits', '2 Messages'].map(item => (
                      <span key={item} className="text-[10px] bg-white/20 px-2 py-1 rounded-badge">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Projets', value: '24', color: 'bg-primary-light text-primary' },
                    { label: 'En cours', value: '5', color: 'bg-blue-100 text-blue-600' },
                    { label: 'Crédits', value: '3', color: 'bg-amber-100 text-warning' },
                    { label: 'Messages', value: '2', color: 'bg-purple-100 text-purple-600' },
                  ].map(stat => (
                    <div key={stat.label} className={`rounded-lg p-3 ${stat.color.split(' ')[0]}`}>
                      <p className={`text-lg font-bold ${stat.color.split(' ')[1]}`}>{stat.value}</p>
                      <p className="text-[10px] text-text-muted font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-3">Les défis du quotidien d&apos;un artisan</h2>
          <div className="w-12 h-1 bg-primary rounded mx-auto mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map(p => (
              <div key={p.title} className="bg-bg rounded-card p-6 hover:shadow-card transition-shadow">
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="text-base font-semibold text-text-primary mb-2">{p.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Fonctionnalités</span>
            <h2 className="text-3xl font-bold text-white mt-2">Tout ce dont vous avez besoin<br />en un seul endroit</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(f => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-card p-6 hover:bg-white/10 transition-colors">
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-14">Comment ça marche ?</h2>
          <div className="relative">
            {/* Dashed connector */}
            <div className="hidden lg:block absolute top-12 left-[calc(16.66%-10px)] right-[calc(16.66%-10px)] h-px border-t-2 border-dashed border-border-custom" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {steps.map((step) => (
                <div key={step.num} className="text-center">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
                    <span className="text-3xl">
                      {step.num === '01' ? '👤' : step.num === '02' ? '⚙️' : '🚀'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits by role */}
      <section className="py-20 bg-bg">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div
                key={b.role}
                className={`rounded-card p-8 border ${b.highlight ? 'bg-primary-light border-primary/30' : 'bg-white border-border-custom'}`}
              >
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="text-lg font-bold text-text-primary mb-4">{b.role}</h3>
                <ul className="space-y-2.5">
                  {b.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                      <svg className="w-4 h-4 text-success flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
