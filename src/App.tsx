
import { useCallback, useEffect, useState } from 'react';

import {
  DonationRecord,
  InquiryRecord,
  PageRoute,
  PoojaBookingRecord,
} from './data/templeData';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DevoteePortalModal } from './components/DevoteePortalModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TempleHistoryPage } from './pages/TempleHistoryPage';
import { AdministrationPage } from './pages/AdministrationPage';
import { PoojaServicesPage } from './pages/PoojaServicesPage';
import { OnlineBookingPage } from './pages/OnlineBookingPage';
import { TempleTimingsPage } from './pages/TempleTimingsPage';
import { FestivalsEventsPage } from './pages/FestivalsEventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { DonationPage } from './pages/DonationPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { NewsPage } from './pages/NewsPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about-us',
  'online-booking',
  'temple-timings',
  'administration',
  'services',
  'events',
  'news',
  'festivals',
  'gallery',
  'contact-us',
  'donations',
  'temple-history',
];

function getInitialRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';

  const rawHash = window.location.hash
    .replace(/^#/, '')
    .trim() as PageRoute;

  return VALID_ROUTES.includes(rawHash) ? rawHash : 'home';
}

function readStoredList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);

    if (!raw) return [];

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function saveStoredList<T>(key: string, data: T[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Handle storage errors gracefully
  }
}

export default function App() {
  // Navigation
  const [currentPage, setCurrentPage] =
    useState<PageRoute>(getInitialRouteFromHash);

  // Booking
  const [selectedPoojaForBooking, setSelectedPoojaForBooking] =
    useState<string | null>(null);

  const [bookingBanner, setBookingBanner] =
    useState<string | null>(null);

  // Devotee portal
  const [portalOpen, setPortalOpen] = useState(false);

  // Stored records
  const [bookings, setBookings] = useState<PoojaBookingRecord[]>(() =>
    readStoredList<PoojaBookingRecord>('sak_bookings')
  );

  const [donations, setDonations] = useState<DonationRecord[]>(() =>
    readStoredList<DonationRecord>('sak_donations')
  );

  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    readStoredList<InquiryRecord>('sak_inquiries')
  );

  // Listen to browser navigation
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getInitialRouteFromHash());

      window.scrollTo({
        top: 0,
        behavior: 'auto',
      });
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Booking notification
  useEffect(() => {
    if (!bookingBanner) return;

    const timer = window.setTimeout(() => {
      setBookingBanner(null);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [bookingBanner]);

  // Navigation handler
  const navigateTo = useCallback((page: PageRoute) => {
    setCurrentPage(page);

    if (page !== 'online-booking') {
      setSelectedPoojaForBooking(null);
      setBookingBanner(null);
    }

    const targetHash = `#${page}`;

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  // Book selected pooja
  const handleBookPooja = useCallback((poojaName: string) => {
    setSelectedPoojaForBooking(poojaName);

    setBookingBanner(
      `Pre-selected "${poojaName}" for your online booking.`
    );

    setCurrentPage('online-booking');

    if (window.location.hash !== '#online-booking') {
      window.history.pushState(null, '', '#online-booking');
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  // Complete booking
  const handleCompleteBooking = useCallback(
    (
      input: Omit<PoojaBookingRecord, 'referenceId' | 'createdAt'>
    ): PoojaBookingRecord => {
      const suffix = Math.floor(
        100000 + Math.random() * 900000
      );

      const record: PoojaBookingRecord = {
        ...input,
        referenceId: `SAK-${suffix}`,
        createdAt: new Date().toISOString(),
      };

      setBookings((prev) => {
        const next = [record, ...prev];

        saveStoredList('sak_bookings', next);

        return next;
      });

      return record;
    },
    []
  );

  // Submit donation
  const handleSubmitDonation = useCallback(
    (
      input: Omit<DonationRecord, 'referenceId' | 'createdAt'>
    ): DonationRecord => {
      const suffix = Math.floor(
        100000 + Math.random() * 900000
      );

      const record: DonationRecord = {
        ...input,
        referenceId: `SAK-D-${suffix}`,
        createdAt: new Date().toISOString(),
      };

      setDonations((prev) => {
        const next = [record, ...prev];

        saveStoredList('sak_donations', next);

        return next;
      });

      return record;
    },
    []
  );

  // Submit inquiry
  const handleSubmitInquiry = useCallback(
    (
      input: Omit<InquiryRecord, 'id' | 'createdAt'>
    ): InquiryRecord => {
      const suffix = Math.floor(
        10000 + Math.random() * 90000
      );

      const record: InquiryRecord = {
        ...input,
        id: `SAK-INQ-${suffix}`,
        createdAt: new Date().toISOString(),
      };

      setInquiries((prev) => {
        const next = [record, ...prev];

        saveStoredList('sak_inquiries', next);

        return next;
      });

      return record;
    },
    []
  );

  // Page rendering
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onBookPooja={handleBookPooja}
            onSubmitDonation={handleSubmitDonation}
          />
        );

      case 'about-us':
        return <AboutPage onNavigate={navigateTo} />;

      case 'temple-history':
        return <TempleHistoryPage />;

      case 'administration':
        return <AdministrationPage onNavigate={navigateTo} />;

      case 'services':
        return (
          <PoojaServicesPage
            onNavigate={navigateTo}
            onBookPooja={handleBookPooja}
          />
        );

      case 'online-booking':
        return (
          <OnlineBookingPage
            initialPoojaName={selectedPoojaForBooking}
            onCompleteBooking={handleCompleteBooking}
          />
        );

      case 'temple-timings':
        return <TempleTimingsPage />;

      case 'events':
      case 'festivals':
        return <FestivalsEventsPage onNavigate={navigateTo} />;

      case 'news':
        return <NewsPage onNavigate={navigateTo} />;

      case 'gallery':
        return <GalleryPage />;

      case 'donations':
        return (
          <DonationPage
            onSubmitDonation={handleSubmitDonation}
          />
        );

      case 'contact-us':
        return (
          <ContactUsPage
            onSubmitInquiry={handleSubmitInquiry}
          />
        );

      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onBookPooja={handleBookPooja}
            onSubmitDonation={handleSubmitDonation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body-md text-on-surface">

      {/* Global Navbar */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenPortal={() => setPortalOpen(true)}
        bookingCount={bookings.length + donations.length}
      />

      {/* Booking Notification */}
      {bookingBanner && currentPage === 'online-booking' && (
        <div
          role="status"
          className="fixed right-4 top-24 z-[60] flex max-w-sm items-center gap-3 rounded-lg border border-secondary bg-secondary-container px-4 py-3 text-on-secondary-container shadow-xl"
        >
          <span className="material-symbols-outlined text-[18px]">
            auto_awesome
          </span>

          <span className="text-sm font-bold">
            {bookingBanner}
          </span>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setBookingBanner(null)}
            className="ml-auto"
          >
            <span className="material-symbols-outlined text-[16px]">
              close
            </span>
          </button>
        </div>
      )}

      {/* Page Content */}
      <main className="w-full flex-1 bg-surface">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Devotee Portal */}
      <DevoteePortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        onNavigate={navigateTo}
        bookings={bookings}
        donations={donations}
      />

    </div>
  );
}
