import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';

export default function Topbar({ title = 'Tableau de bord', breadcrumb = [] }) {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.auth);

  const initials = currentUser?.nom
    ? currentUser.nom.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'AP';

  return (
    <header className="fixed top-0 left-[260px] right-0 h-16 bg-white border-b border-border-custom z-30 flex items-center justify-between px-8">
      {/* Left: title + breadcrumb */}
      <div>
        <h1 className="text-[16px] font-semibold text-text-primary leading-tight">{title}</h1>
        {breadcrumb.length > 0 && (
          <p className="text-[12px] text-text-muted mt-0.5">
            {breadcrumb.join(' / ')}
          </p>
        )}
      </div>

      {/* Right: search + bell + avatar */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-bg rounded-lg px-3 py-2 w-52">
          <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher un projet..."
            className="bg-transparent text-sm text-text-secondary placeholder-text-muted outline-none w-full"
          />
        </div>

        {/* Notification bell */}
        <button className="relative p-2 rounded-lg hover:bg-bg transition-colors">
          <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Avatar + logout */}
        <button
          onClick={() => dispatch(logout())}
          className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold hover:bg-opacity-90 transition-all"
          title="Se déconnecter"
        >
          {initials}
        </button>
      </div>
    </header>
  );
}
