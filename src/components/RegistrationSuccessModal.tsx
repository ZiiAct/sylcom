import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import calendarSvg from '@/assets/svg/calendar.svg';
import mapPinSvg from '@/assets/svg/map-pin.svg';

interface RegistrationSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  accountName: string;
  accountEmail?: string | null;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  locationLines: string[];
}

export function RegistrationSuccessModal({
  isOpen,
  onClose,
  accountName,
  accountEmail,
  eventTitle,
  eventDate,
  eventTime,
  locationLines,
}: RegistrationSuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="reg-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="reg-modal-card">
        <div className="reg-modal-header">
          <button
            type="button"
            className="reg-modal-close-icon"
            onClick={onClose}
            aria-label="Tutup popup"
          >
            ×
          </button>

          <div className="reg-modal-check-badge" aria-hidden="true">
            ✓
          </div>
          <p className="reg-modal-kicker">Pendaftaran Berhasil</p>
          <h2 id="reg-modal-title" className="reg-modal-event-title">
            {eventTitle}
          </h2>
        </div>

        <div className="reg-modal-body">
          <div className="reg-modal-info-box">
            <div className="reg-modal-info-content">
              <div className="reg-modal-info-row">
                <div className="reg-modal-account-avatar" aria-hidden="true">
                  {accountName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="reg-modal-label">Nama Akun</p>
                  <p className="reg-modal-value is-strong">{accountName}</p>
                  {accountEmail && <p className="reg-modal-subvalue">{accountEmail}</p>}
                </div>
              </div>

              <div className="reg-modal-info-row">
                <img src={mapPinSvg} alt="" className="reg-modal-icon" />
                <div>
                  <p className="reg-modal-label">Lokasi</p>
                  {locationLines.map((line) => (
                    <p key={line} className="reg-modal-value">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="reg-modal-info-row">
                <img src={calendarSvg} alt="" className="reg-modal-icon" />
                <div>
                  <p className="reg-modal-label">Jadwal Event</p>
                  <p className="reg-modal-value">{eventDate}</p>
                  <p className="reg-modal-value">{eventTime}</p>
                </div>
              </div>
            </div>

            <div className="reg-modal-status-bar">Status Registrasi: Terdaftar ✓</div>
          </div>

          <button type="button" className="btn-navy-solid reg-modal-close-btn" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
