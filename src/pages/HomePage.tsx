import { useState } from "react";

import { DonationRecord, PageRoute } from "../data/templeData";

import { GalleryLightbox } from "../components/GalleryLightbox";

import { QuickActionCards } from "../components/Home/QuickActionCards";
import { AboutSection } from "../components/Home/AboutSection";
import { HistoryTimeline } from "../components/Home/HistoryTimeline";
import { PoojaServicesSection } from "../components/Home/PoojaServicesSection";
import { SacredArchitectureSection } from "../components/Home/SacredArchitectureSection";
import { ConsecrationSection } from "../components/Home/ConsecrationSection";
import { KodimaramSection } from "../components/Home/KodimaramSection";
import { ThiruUthsavamSection } from "../components/Home/ThiruUthsavamSection";
import { DevotionalActivities } from "../components/Home/DevotionalActivities";
import { TempleTimingsSection } from "../components/Home/TempleTimingsSection";
import { TempleGallerySection } from "../components/Home/TempleGallerySection";
import { DonationSection } from "../components/Home/DonationSection";
import { AdministrationCTA } from "../components/Home/AdministrationCTA";
import HeroSection from "../components/Home/HeroSection";

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onBookPooja: (poojaName: string) => void;
  onSubmitDonation: (
    donation: Omit<DonationRecord, "referenceId" | "createdAt">,
  ) => DonationRecord;
}

export function HomePage({
  onNavigate,
  onBookPooja,
  onSubmitDonation,
}: HomePageProps) {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  return (
    <div className="flex w-full flex-col">
      {/* 01 - Hero */}
      <HeroSection onNavigate={onNavigate} />

      {/* 02 - Quick Actions */}
      <QuickActionCards onNavigate={onNavigate} />

      {/* 03 - Temple Heritage */}
      <AboutSection onNavigate={onNavigate} />

      {/* 04 - History */}
      <HistoryTimeline />

      {/* 05 - Pooja Services */}
      <PoojaServicesSection onNavigate={onNavigate} onBookPooja={onBookPooja} />

      {/* 06 - Sacred Architecture */}
     <SacredArchitectureSection onNavigate={onNavigate} />

      {/* 07 - Consecrations */}
      <ConsecrationSection />

      {/* 08 - Kodimaram */}
      <KodimaramSection onNavigate={onNavigate} />

      {/* 09 - Thiru Uthsavam */}
      <ThiruUthsavamSection />

      {/* 10 - Devotional Activities */}
      <DevotionalActivities />

      {/* 11 - Temple Timings */}
      <TempleTimingsSection onNavigate={onNavigate} />

      {/* 12 - Gallery */}
      <TempleGallerySection
        onNavigate={onNavigate}
        onOpenGallery={setGalleryIndex}
      />

      {/* 13 - Donation */}
      <DonationSection onSubmitDonation={onSubmitDonation} />

      {/* 14 - Administration */}
      <AdministrationCTA onNavigate={onNavigate} />

      {/* Gallery Lightbox */}
      {/* <GalleryLightbox
        photos={GALLERY_PHOTOS}
        currentIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      /> */}
    </div>
  );
}
