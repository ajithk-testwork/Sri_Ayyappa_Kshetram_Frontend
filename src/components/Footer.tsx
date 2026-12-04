import { PageRoute, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from './SacredImage';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-primary text-on-primary border-t-2 border-secondary-fixed-dim">
      <div className="max-w-7xl mx-auto px-margin py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg pb-space-lg border-b border-secondary-fixed-dim/30">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <SacredImage
                src={TEMPLE_IMAGES.logo}
                alt="Sri Ayyappa Kshetram Logo"
                className="h-8 w-8 object-contain bg-surface rounded-lg p-0.5"
                fallbackTitle="SAK"
              />
              <span className="font-headline-sm text-secondary-fixed">
                Sri Ayyappa Kshetram
              </span>
            </div>
            <p className="font-body-sm text-inverse-on-surface">
              C.P.W.D Quarters, K.K. Nagar, Chennai – 78
            </p>
            <a
              href="tel:+914423660000"
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors tabular-nums"
            >
              Phone: +91 44 2366 0000
            </a>
            <a
              href="mailto:info@sriayyappakshetram.org"
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors"
            >
              Email: info@sriayyappakshetram.org
            </a>
          </div>

          <div className="flex flex-col gap-space-xs items-start">
            <h3 className="font-title-md text-secondary-fixed mb-space-xs">Quick Links</h3>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about-us')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('temple-history')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Temple History
            </button>
            <button
              type="button"
              onClick={() => onNavigate('temple-timings')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Temple Timings
            </button>
            <button
              type="button"
              onClick={() => onNavigate('festivals')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Festivals
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact-us')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          <div className="flex flex-col gap-space-xs items-start">
            <h3 className="font-title-md text-secondary-fixed mb-space-xs">Seva &amp; Offerings</h3>
            <button
              type="button"
              onClick={() => onNavigate('online-booking')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Online Pooja Booking
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Temple Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('donations')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Annadanam &amp; Donations
            </button>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Upcoming Events
            </button>
            <button
              type="button"
              onClick={() => onNavigate('administration')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Temple Administration
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="font-body-sm text-inverse-on-surface hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Photo Gallery
            </button>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="font-title-md text-secondary-fixed">Connect With Us</h3>
            <div className="flex items-center gap-space-md">
              <button
                type="button"
                aria-label="Temple Heritage"
                onClick={() => onNavigate('about-us')}
                className="w-9 h-9 rounded-full border border-secondary-fixed-dim/50 flex items-center justify-center text-secondary-fixed hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">public</span>
              </button>
              <button
                type="button"
                aria-label="Temple Announcements"
                onClick={() => onNavigate('news')}
                className="w-9 h-9 rounded-full border border-secondary-fixed-dim/50 flex items-center justify-center text-secondary-fixed hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">campaign</span>
              </button>
              <button
                type="button"
                aria-label="Temple Location & Directions"
                onClick={() => onNavigate('contact-us')}
                className="w-9 h-9 rounded-full border border-secondary-fixed-dim/50 flex items-center justify-center text-secondary-fixed hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">location_on</span>
              </button>
            </div>
            <p className="font-headline-sm text-secondary-fixed-dim mt-space-sm">
              Swamiye Saranam Ayyappa
            </p>
          </div>
        </div>

        <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm text-inverse-on-surface font-body-sm">
          <span>© 1973–2026 Sri Ayyappa Kshetram, K.K. Nagar, Chennai. All rights reserved.</span>
          <span>Est. 1973</span>
        </div>
      </div>
    </footer>
  );
}
