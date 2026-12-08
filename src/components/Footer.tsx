import { Link } from 'react-router-dom';
import { ASSETS } from '@/data/content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo-circle" aria-label="SYLCOM Beranda">
            <img src={ASSETS.logo} alt="Logo SYLCOM" className="footer-logo-img" />
          </Link>
          <h2 className="footer-brand-title">SYLCOM</h2>
          <p className="footer-brand-desc">
            Komunitas pengembangan kepemimpinan generasi muda yang mendorong kolaborasi, inovasi,
            dan kontribusi positif bagi masyarakat.
          </p>
        </div>

        <div className="footer-nav-col">
          <h3 className="footer-col-heading">Jelajahi</h3>
          <ul className="footer-link-list">
            <li>
              <Link to="/" className="footer-link">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/kegiatan" className="footer-link">
                Program &amp; Aktivitas
              </Link>
            </li>
            <li>
              <Link to="/news" className="footer-link">
                Berita &amp; Informasi
              </Link>
            </li>
            <li>
              <Link to="/about#nilai-utama" className="footer-link">
                Nilai-Nilai Utama
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact-col">
          <h3 className="footer-col-heading">Kontak &amp; Social Media</h3>
          <ul className="footer-link-list">
            <li>
              <a
                href="https://www.instagram.com/sylcom.id?obrf=emN1MTQwMWp4cnZv"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/6285150777751"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href="mailto:Officialsylcom@gmail.com" className="footer-link">
                Officialsylcom@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p>© 2026. Hak cipta dilindungi.</p>
        <p>
          Nama, email, dan data yang Anda isi digunakan untuk mengelola akun dan layanan yang Anda
          pilih. Pada dasbor admin, Masuk dengan Google menggunakan identitas akun, nama, email, dan
          status verifikasi email untuk autentikasi. Rincian tersedia pada{' '}
          <a
            href="https://kaderisasi.salmanitb.com/privacy-policy#google"
            target="_blank"
            rel="noreferrer"
            className="footer-privacy-link"
          >
            bagian Masuk dengan Google
          </a>{' '}
          di Kebijakan Privasi.
        </p>
      </div>
    </footer>
  );
}
