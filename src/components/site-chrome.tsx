"use client";

import Navbar from "@/components/navbar";
import BookingModal from "@/components/ui/booking-modal";
import ScrollToTop from "@/components/scroll-to-top";
import PageTransition from "@/components/page-transition";
import Magnetic from "@/components/magnetic";
import ScrollSkew from "@/components/scroll-skew";
import GrainOverlay from "@/components/grain-overlay";
import { useBookingModalStore } from "@/hooks/use-booking-modal";

/**
 * Fixed/overlay chrome shared across every route. Lives outside the
 * ScrollSmoother content so transforms never affect it. The booking modal is
 * driven by a global store, so any component can open it from anywhere.
 */
export default function SiteChrome() {
  const { isOpen, closeModal } = useBookingModalStore();

  return (
    <>
      <PageTransition />
      <Navbar />
      <Magnetic />
      <ScrollSkew />
      <GrainOverlay />
      <ScrollToTop />
      <BookingModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}
