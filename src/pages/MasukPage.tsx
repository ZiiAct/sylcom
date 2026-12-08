import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SiteLayout } from '@/components/SiteLayout';
import { ASSETS } from '@/data/content';
import { useAuth } from '@/context/auth-context';
import googleIconSvg from '@/assets/svg/google-icon.svg';

export function MasukPage() {
  const navigate = useNavigate();
  const { signInWithEmail, signInWithGoogle, sendPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!email.trim() || !password.trim()) {
      setFeedback({ type: 'error', message: 'Email dan password wajib diisi.' });
      return;
    }

    setSubmitting(true);
    const result = await signInWithEmail(email, password);
    setSubmitting(false);

    if (result.error) {
      setFeedback({ type: 'error', message: result.error });
      return;
    }

    setFeedback({
      type: 'success',
      message: 'Berhasil masuk! Mengarahkan ke halaman utama...',
    });
    setTimeout(() => navigate('/'), 500);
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

  const handleForgotPassword = async () => {
    setFeedback(null);
    if (!email.trim()) {
      setFeedback({
        type: 'error',
        message: 'Masukkan alamat email Anda terlebih dahulu untuk mengirim link reset password.',
      });
      return;
    }

    setSubmitting(true);
    const result = await sendPasswordReset(email);
    setSubmitting(false);

    if (result.error) {
      setFeedback({ type: 'error', message: result.error });
      return;
    }

    setFeedback({
      type: 'success',
      message: `Link reset password telah dikirim ke ${email}. Silakan periksa email Anda.`,
    });
  };

  return (
    <SiteLayout hideChrome>
      <div className="auth-page">
        <Link to="/" className="auth-logo-banner" aria-label="SYLCOM Beranda">
          <img src={ASSETS.logo} alt="Logo SYLCOM" className="auth-logo-img" />
          <span className="auth-logo-wordmark">SYLCOM</span>
        </Link>

        <div className="auth-card">
          <h1 className="auth-title">Masuk ke Akun</h1>
          <p className="auth-subtitle">Lanjutkan kegiatan dan kelola profil</p>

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
          </div>

          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">atau dengan email</span>
            <span className="auth-divider-line" />
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="masuk-email" className="auth-label">
                Email
              </label>
              <input
                id="masuk-email"
                type="email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                disabled={submitting}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="masuk-password" className="auth-label">
                Password
              </label>
              <input
                id="masuk-password"
                type="password"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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
              {submitting ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <div className="auth-forgot-row">
            <button
              type="button"
              className="auth-forgot-btn"
              onClick={handleForgotPassword}
              disabled={submitting}
            >
              Lupa Password?
            </button>
          </div>

          <p className="auth-switch-text">
            Belum punya akun?{' '}
            <Link to="/daftar" className="auth-switch-link">
              Buat akun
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
