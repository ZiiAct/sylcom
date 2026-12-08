import type { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

interface SiteLayoutProps {
  children: ReactNode;
  hideChrome?: boolean;
}

export function SiteLayout({ children, hideChrome = false }: SiteLayoutProps) {
  return (
    <div className="sylcom-viewport">
      <div className="sylcom-scale">
        {!hideChrome && <Navbar />}
        <main className="sylcom-main">{children}</main>
        {!hideChrome && <Footer />}
      </div>
    </div>
  );
}
