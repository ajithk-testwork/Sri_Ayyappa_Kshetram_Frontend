import { useState } from 'react';
import { PageRoute, POOJA_SERVICES, TEMPLE_IMAGES } from '../data/templeData';

interface PoojaServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onBookPooja: (poojaName: string) => void;
}

type CategoryFilter = 'all' | 'homams' | 'abhishekams' | 'sevas';

export function PoojaServicesPage({ onNavigate, onBookPooja }: PoojaServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const filteredPoojas = POOJA_SERVICES.filter(
    (p) => selectedCategory === 'all' || p.category === selectedCategory
  );

  const getIconContainerStyle = (style: 'primary' | 'tertiary' | 'secondary') => {
    if (style === 'tertiary') return 'bg-tertiary/10 text-tertiary';
    if (style === 'secondary') return 'bg-secondary/15 text-secondary';
    return 'bg-primary/10 text-primary';
  };

  const getBadgeStyle = (style: 'primary' | 'tertiary' | 'secondary') => {
    if (style === 'tertiary') return 'bg-tertiary-fixed text-on-tertiary-fixed';
    if (style === 'secondary') return 'bg-secondary-fixed text-on-secondary-fixed';
    return 'bg-surface-container-high text-on-surface-variant';
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full -mt-16 pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.servicesHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/50" />
        <div className="relative max-w-7xl mx-auto px-margin flex flex-col items-start gap-space-md">
          <div className="inline-flex items-center gap-space-sm bg-secondary-container/20 backdrop-blur-sm px-space-md py-space-xs rounded-lg">
            <span className="material-symbols-outlined icon-filled text-secondary-fixed text-[18px]">
              temple_hindu
            </span>
            <span className="font-label-md text-secondary-fixed uppercase">
              Vazhipadu &amp; Seva Directory
            </span>
          </div>
          <h1 className="font-display-lg text-on-primary max-w-3xl">Sacred Offerings</h1>
          <p className="font-body-lg text-inverse-on-surface max-w-2xl">
            Poojas and Sevas performed in strict accordance with Kerala Tantric traditions at Sri
            Ayyappa Kshetram. Offer your prayers for peace, prosperity, and divine grace.
          </p>
          <div className="flex flex-wrap items-center gap-space-lg pt-space-sm">
            <div className="flex items-center gap-space-sm text-secondary-fixed">
              <span className="material-symbols-outlined text-[20px]">verified</span>
              <span className="font-label-lg tabular-nums">16 Traditional Sevas</span>
            </div>
            <div className="flex items-center gap-space-sm text-secondary-fixed">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
              <span className="font-label-lg">Daily &amp; Special Timings</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="w-full py-space-xl lg:py-16">
        <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
          {/* Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-low p-space-md rounded-xl shadow-sm">
            <div aria-label="Pooja Categories" className="flex flex-wrap items-center gap-space-sm" role="tablist">
              {[
                { key: 'all' as const, label: 'All Poojas (16)' },
                { key: 'homams' as const, label: 'Homams' },
                { key: 'abhishekams' as const, label: 'Abhishekams' },
                { key: 'sevas' as const, label: 'Daily & Special Sevas' },
              ].map((tab) => {
                const isActive = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`font-label-lg uppercase px-space-md py-space-sm rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm">
              <span className="material-symbols-outlined text-secondary text-[18px]">info</span>
              <span>
                Showing <strong className="text-primary tabular-nums">{filteredPoojas.length}</strong>{' '}
                sacred offerings
              </span>
            </div>
          </div>

          {/* 16-Pooja Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-space-lg">
            {filteredPoojas.map((pooja) => (
              <article
                key={pooja.id}
                className="bg-surface-container-low rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md"
              >
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${getIconContainerStyle(
                        pooja.iconStyle
                      )}`}
                    >
                      <span className="material-symbols-outlined icon-filled text-[24px]">
                        {pooja.icon}
                      </span>
                    </div>
                    <span
                      className={`font-label-md uppercase px-space-sm py-space-xs rounded-lg ${getBadgeStyle(
                        pooja.iconStyle
                      )}`}
                    >
                      {pooja.categoryLabel}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-primary mt-space-xs">{pooja.name}</h2>
                  <p className="font-body-sm text-on-surface-variant">{pooja.description}</p>
                </div>

                <div className="flex flex-col gap-space-sm pt-space-sm">
                  <div className="flex items-center justify-between text-on-surface-variant font-body-sm bg-surface-container p-space-sm rounded-lg">
                    <span>Vazhipadu</span>
                    <span className="font-title-md text-secondary tabular-nums">
                      {pooja.priceLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookPooja(pooja.name)}
                    className="w-full bg-primary hover:bg-primary-container text-on-primary font-label-lg uppercase py-space-sm px-space-md rounded-lg transition-colors flex items-center justify-center gap-space-xs cursor-pointer"
                  >
                    <span>Book Now</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Callout Banner */}
      <section className="w-full pb-space-xl lg:pb-20">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="relative overflow-hidden rounded-xl bg-tertiary text-on-tertiary p-space-xl lg:p-12 shadow-md">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
              <div className="flex flex-col gap-space-sm max-w-2xl">
                <span className="font-label-md text-secondary-fixed uppercase">
                  Vazhipadu &amp; Sankalpam
                </span>
                <h2 className="font-headline-md text-on-tertiary">
                  Plan Your Special Vazhipadu Arrangements
                </h2>
                <p className="font-body-md text-tertiary-fixed">
                  Book your poojas online in advance or contact the Sri Ayyappa Kshetram office for
                  customized family sankalpams, festival sponsorships, and Annadanam offerings.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-space-md shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('online-booking')}
                  className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-lg uppercase px-space-lg py-space-md rounded-lg transition-colors inline-flex items-center gap-space-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">event_available</span>
                  <span>Book Online</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="bg-tertiary-container text-on-tertiary hover:bg-primary hover:text-on-primary font-label-lg uppercase px-space-lg py-space-md rounded-lg transition-colors inline-flex items-center gap-space-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">call</span>
                  <span>Contact Temple Office</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
