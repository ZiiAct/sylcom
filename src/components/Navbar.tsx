import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ASSETS } from '@/data/content';
import { useAuth } from '@/context/auth-context';

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, profile, loading, signOut } = useAuth();

  const isAbout = pathname === '/about';
  const isKegiatan = pathname.startsWith('/kegiatan');
  const isNews = pathname.startsWith('/news');
  const isDaftar = pathname === '/daftar';

  const displayName =
    profile?.full_name ||
    (typeof user?.user_metadata?.full_name === 'string' && user.user_metadata.full_name) ||
    user?.email?.split('@')[0] ||
    'Anggota';

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="site-navbar">
      <div className="site-navbar-inner">
        <Link to="/" className="navbar-logo-link" aria-label="SYLCOM Beranda">
          <img src={ASSETS.logo} alt="Logo SYLCOM" className="navbar-logo-img" />
        </Link>

        <nav className="navbar-links" aria-label="Navigasi Utama">
          <Link to="/about" className={`navbar-link ${isAbout ? 'is-active' : ''}`}>
            About Us
          </Link>
          <Link to="/kegiatan" className={`navbar-link ${isKegiatan ? 'is-active' : ''}`}>
            Programs &amp; Activities
          </Link>
          <Link to="/daftar" className={`navbar-link ${isDaftar ? 'is-active' : ''}`}>
            Registration
          </Link>
          <Link to="/news" className={`navbar-link ${isNews ? 'is-active' : ''}`}>
            News &amp; Updates
          </Link>
        </nav>

        <div className="navbar-actions">
          {!loading && user ? (
            <>
              <span className="nav-user-pill" title={user.email ?? displayName}>
                <span className="nav-user-avatar">{displayName.charAt(0).toUpperCase()}</span>
                <span className="nav-user-name">{displayName}</span>
              </span>
              <button type="button" className="nav-btn-masuk" onClick={handleLogout}>
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/masuk" className="nav-btn-masuk">
                Masuk
              </Link>
              <Link to="/daftar" className="nav-btn-daftar">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
