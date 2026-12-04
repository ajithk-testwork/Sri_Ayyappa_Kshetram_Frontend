
import { useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import { PageRoute, TEMPLE_IMAGES } from "../data/templeData";
import { SacredImage } from "./SacredImage";

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenPortal: () => void;
  bookingCount: number;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: "Home", route: "home" },
  { label: "About Us", route: "about-us" },
  { label: "Online Booking", route: "online-booking" },
  { label: "Temple Timings", route: "temple-timings" },
  { label: "Administration", route: "administration" },
  { label: "Services", route: "services" },
  { label: "Events", route: "events" },
  { label: "News", route: "news" },
  { label: "Festivals", route: "festivals" },
  { label: "Gallery", route: "gallery" },
  { label: "Contact Us", route: "contact-us" },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenPortal,
  bookingCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const isActive = (route: PageRoute) =>
    currentPage === route ||
    (route === "about-us" && currentPage === "temple-history");

  const extraMobileItems: { label: string; route: PageRoute }[] = [
    { label: "Temple History", route: "temple-history" },
    { label: "Donations & Seva", route: "donations" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#C99A36]/30 bg-[#F8F3E9]/95 shadow-[0_4px_20px_rgba(57,8,13,0.08)] backdrop-blur-xl">

      {/* TOP ROW */}
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex min-w-0 shrink-0 items-center gap-3 rounded-lg text-left"
        >
          <SacredImage
            src={TEMPLE_IMAGES.logo}
            alt="Sri Ayyappa Kshetram Logo"
            className="h-11 w-11 object-contain"
            fallbackTitle="SAK"
          />

          <div className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-serif text-[17px] font-bold uppercase leading-tight tracking-wide text-[#681018] sm:text-xl">
              Sri Ayyappa Kshetram
            </span>

            <span className="mt-1 whitespace-nowrap text-[11px] font-semibold tracking-wide text-[#665D52] sm:text-sm">
              Est. 1973 <span className="text-[#C99A36]">•</span> K.K. Nagar
            </span>
          </div>
        </button>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">

          <button
            type="button"
            onClick={() => handleNavClick("online-booking")}
            className="rounded-xl border border-[#A77A23] bg-[#E9B949] px-7 py-3 text-sm font-bold uppercase tracking-wide text-[#39080D] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C99A36] hover:shadow-md"
          >
            Book Pooja
          </button>

          <button
            type="button"
            onClick={onOpenPortal}
            aria-label="Open Devotee Seva Portal"
            title="Devotee Seva Portal"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#681018] text-white transition-colors hover:bg-[#39080D]"
          >
            <UserRound size={21} />

            {bookingCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#E9B949] px-1 text-[10px] font-bold text-[#39080D]">
                {bookingCount}
              </span>
            )}
          </button>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">

          <button
            type="button"
            onClick={() => handleNavClick("online-booking")}
            className="rounded-lg border border-[#A77A23] bg-[#E9B949] px-3 py-2 text-[11px] font-bold uppercase text-[#39080D] sm:px-5 sm:text-xs"
          >
            Book Pooja
          </button>

          <button
            type="button"
            onClick={onOpenPortal}
            aria-label="Open Devotee Portal"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#681018] text-white"
          >
            <UserRound size={18} />

            {bookingCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9B949] px-1 text-[9px] font-bold text-[#39080D]">
                {bookingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#681018] transition-colors hover:bg-[#681018]/10"
          >
            {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* DESKTOP NAVIGATION */}
      <div className="hidden border-t border-[#C99A36]/20 lg:block">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-center gap-0.5 px-3 py-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.route);

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-bold uppercase tracking-[0.035em] transition-all xl:px-3 xl:text-xs ${
                  active
                    ? "bg-[#681018] text-[#F8F3E9] shadow-sm"
                    : "text-[#665D52] hover:bg-[#681018]/10 hover:text-[#681018]"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleNavClick("temple-history")}
            aria-current={
              currentPage === "temple-history" ? "page" : undefined
            }
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-bold uppercase tracking-[0.035em] transition-all xl:px-3 xl:text-xs ${
              currentPage === "temple-history"
                ? "bg-[#681018] text-[#F8F3E9]"
                : "text-[#665D52] hover:bg-[#681018]/10 hover:text-[#681018]"
            }`}
          >
            History
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("donations")}
            aria-current={
              currentPage === "donations" ? "page" : undefined
            }
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-bold uppercase tracking-[0.035em] transition-all xl:px-3 xl:text-xs ${
              currentPage === "donations"
                ? "bg-[#681018] text-[#F8F3E9]"
                : "text-[#665D52] hover:bg-[#681018]/10 hover:text-[#681018]"
            }`}
          >
            Donations
          </button>
        </nav>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-[#C99A36]/30 bg-[#F8F3E9] shadow-xl lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {[...NAV_ITEMS, ...extraMobileItems].map((item) => {
              const active = isActive(item.route);

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={active ? "page" : undefined}
                  className={`w-full rounded-lg px-4 py-3 text-left text-sm font-bold uppercase tracking-wide transition-colors ${
                    active
                      ? "bg-[#681018] text-white"
                      : "text-[#665D52] hover:bg-[#681018]/10 hover:text-[#681018]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#C99A36]/30 pt-4">
              <button
                type="button"
                onClick={() => handleNavClick("online-booking")}
                className="rounded-lg bg-[#E9B949] px-4 py-3 text-xs font-bold uppercase text-[#39080D]"
              >
                Book Pooja
              </button>

              <button
                type="button"
                onClick={() => handleNavClick("donations")}
                className="rounded-lg bg-[#681018] px-4 py-3 text-xs font-bold uppercase text-white"
              >
                Donate Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
