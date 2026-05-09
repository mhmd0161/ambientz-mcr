import Hero from "@/components/Hero";
import BrandBar from "@/components/BrandBar";
import ServicesGrid from "@/components/ServicesGrid";
import GalleryPreview from "@/components/GalleryPreview";
import FinanceBanner from "@/components/FinanceBanner";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandBar />
      <ServicesGrid />
      <GalleryPreview />
      <FinanceBanner />
      <Testimonials />
      <CTA />
    </>
  );
}
