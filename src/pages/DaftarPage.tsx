import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SiteLayout } from '@/components/SiteLayout';
import { ASSETS } from '@/data/content';
import { useAuth } from '@/context/auth-context';
import googleIconSvg from '@/assets/svg/google-icon.svg';

export function DaftarPage() {
  const navigate = useNavigate();
  const { signUpWithEmail, signInWithGoogle } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!fullName.trim() || !email.trim()) {
      setFeedback({ type: 'error', message: 'Nama lengkap dan email wajib diisi.' });
      return;
    }
    if (password.length < 6) {
      setFeedback({ type: 'error', message: 'Password minimal harus terdiri dari 6 karakter.' });
      return;
    }
    if (password !== confirmPassword) {
      setFeedback({ type: 'error', message: 'Konfirmasi password tidak cocok.' });
      return;
    }

    setSubmitting(true);
    const result = await signUpWithEmail(fullName, email, password);
    setSubmitting(false);

    if (result.error) {
      setFeedback({ type: 'error', message: result.error });
      return;
    }

    if (result.needsEmailConfirmation) {
      setFeedback({
        type: 'success',
        message: `Akun untuk ${email} berhasil dibuat! Silakan cek kotak masuk email Anda untuk verifikasi sebelum masuk.`,
      });
      setFullName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      return;
    }

    setFeedback({
      type: 'success',
      message: 'Pendaftaran berhasil! Mengarahkan ke halaman utama...',
    });
    setTimeout(() => navigate('/'), 700);
  };

  const handleGoogleSignIn = async () => {
    setFeedback(null);
    setSubmitting(true);
    const result = await signInWithGoogle();
    setSubmitting(false);

    if (result.error) {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  return (
    <SiteLayout hideChrome>
      <div className="auth-page">
        <Link to="/" className="auth-logo-banner" aria-label="SYLCOM Beranda">
          <img src={ASSETS.logo} alt="Logo SYLCOM" className="auth-logo-img" />
          <span className="auth-logo-wordmark">SYLCOM</span>
        </Link>

        <div className="auth-card">
          <h1 className="auth-title">Buat akun</h1>
          <p className="auth-subtitle">Daftar untuk mengikuti kegiatan</p>

          <button
            type="button"
            className="auth-google-btn"
            onClick={handleGoogleSignIn}
            disabled={submitting}
          >
            <img src={googleIconSvg} alt="" className="auth-google-icon" />
            <span>Sign in with Google</span>
          </button>

          <div className="auth-note">
            <p>
              Email yang sama akan masuk ke akun Anda. Jika belum punya akun, akun akan dibuat
              otomatis.
            </p>
            <p>
              Tidak perlu membuat password sekarang. Anda bisa membuatnya nanti melalui Lupa
              password.
            </p>
          </div>

          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">atau dengan email</span>
            <span className="auth-divider-line" />
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="daftar-nama" className="auth-label">
                Nama Lengkap
              </label>
              <input
                id="daftar-nama"
                type="text"
                className="auth-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                disabled={submitting}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="daftar-email" className="auth-label">
                Email
              </label>
              <input
                id="daftar-email"
                type="email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                disabled={submitting}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="daftar-password" className="auth-label">
                Password
              </label>
              <span className="auth-hint">Minimal 6 karakter</span>
              <input
                id="daftar-password"
                type="password"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                disabled={submitting}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="daftar-confirm" className="auth-label">
                Konfirmasi Password
              </label>
              <input
                id="daftar-confirm"
                type="password"
                className="auth-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                disabled={submitting}
              />
            </div>

            {feedback && (
              <div
                className={`auth-feedback ${feedback.type === 'error' ? 'is-error' : 'is-success'}`}
                role="status"
              >
                {feedback.message}
              </div>
            )}

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? 'Memproses...' : 'Daftar'}
            </button>
          </form>

          <p className="auth-switch-text">
            Sudah punya akun?{' '}
            <Link to="/masuk" className="auth-switch-link">
              Masuk
            </Link>
          </p>
        </div>

        <p className="auth-help-text">
          Butuh bantuan?{' '}
          <a
            href="https://wa.me/6285156168499"
            target="_blank"
            rel="noreferrer"
            className="auth-help-link"
          >
            Hubungi admin melalui WhatsApp
          </a>
          .
        </p>

        <Link to="/" className="auth-home-btn">
          Kembali ke Beranda
        </Link>
      </div>
    </SiteLayout>
  );
}
