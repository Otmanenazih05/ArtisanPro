import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';

const navItems = {
  principal: [
    {
      label: 'Dashboard',
      path: '/dashboard',
      roles: ['artisan', 'client'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      label: 'Dashboard',
      path: '/admin',
      roles: ['admin'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      label: 'Projets',
      path: '/projects',
      roles: ['artisan', 'client'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      label: 'Marketplace',
      path: '/marketplace',
      roles: ['artisan', 'client'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ],
  gestion: [
    {
      label: 'Crédits',
      path: '/credits',
      roles: ['artisan'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      label: 'Messages',
      path: '/messages',
      roles: ['artisan', 'client'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      label: 'Notifications',
      path: '/notifications',
      roles: ['artisan', 'client'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
    },
  ],
  admin: [
    {
      label: 'Admin',
      path: '/admin',
      roles: ['admin'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      label: 'Validations',
      path: '/admin/validations',
      roles: ['admin'],
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
  ],
};

function NavLink({ item, currentPath }) {
  const isActive = currentPath === item.path || currentPath.startsWith(item.path + '/');
  return (
    <Link
      to={item.path}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
        ${isActive
          ? 'bg-primary-light text-primary border-l-[3px] border-primary -ml-[1px] pl-[11px]'
          : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary border-l-[3px] border-transparent'
        }`}
    >
      <span className={isActive ? 'text-primary' : 'text-text-muted group-hover:text-text-secondary'}>
        {item.icon}
      </span>
      {item.label}
    </Link>
  );
}

export default function Sidebar() {
  const dispatch = useDispatch();
  const { currentUser, userRole } = useSelector((state) => state.auth);
  const currentPath = window.location.pathname;

  const principalItems = navItems.principal.filter(item => item.roles.includes(userRole));
  const gestionItems = navItems.gestion.filter(item => item.roles.includes(userRole));
  const adminItems = navItems.admin.filter(item => item.roles.includes(userRole));

  const initials = currentUser?.nom
    ? currentUser.nom.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'AP';

  const roleLabel = {
    artisan: 'MAÎTRE ARTISAN',
    client: 'CLIENT',
    admin: 'ADMINISTRATEUR',
  }[userRole] || '';

  return (
    <aside className="fixed top-0 left-0 h-screen w-[260px] bg-white border-r border-border-custom flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border-custom">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 0L4 4m5.121 5.121L4 9" />
          </svg>
        </div>
        <span className="text-[17px] font-bold text-text-primary tracking-tight">ArtisanPro</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
        {/* Principal */}
        {principalItems.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 mb-2">Principal</p>
            <div className="space-y-0.5">
              {principalItems.map((item) => (
                <NavLink key={item.path + item.label} item={item} currentPath={currentPath} />
              ))}
            </div>
          </div>
        )}

        {/* Gestion */}
        {gestionItems.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 mb-2">Gestion</p>
            <div className="space-y-0.5">
              {gestionItems.map((item) => (
                <NavLink key={item.path} item={item} currentPath={currentPath} />
              ))}
            </div>
          </div>
        )}

        {/* Administration */}
        {adminItems.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 mb-2">Administration</p>
            <div className="space-y-0.5">
              {adminItems.map((item) => (
                <NavLink key={item.path} item={item} currentPath={currentPath} />
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        <div className="space-y-0.5">
          <Link
            to="/profile"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
              ${currentPath === '/profile'
                ? 'bg-primary-light text-primary border-l-[3px] border-primary -ml-[1px] pl-[11px]'
                : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary border-l-[3px] border-transparent'
              }`}
          >
            <svg className="w-5 h-5 text-text-muted group-hover:text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </Link>
          <button
            onClick={() => dispatch(logout())}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-red-50 hover:text-danger border-l-[3px] border-transparent transition-all duration-150"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </nav>

      {/* User block at bottom */}
      {currentUser && (
        <div className="px-4 py-4 border-t border-border-custom">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">{currentUser.nom}</p>
              <p className="text-[10px] text-text-muted font-medium tracking-wide">{roleLabel}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
