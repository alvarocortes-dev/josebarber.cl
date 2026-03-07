import { GALLERY_SLIDES } from "@/data/gallery-slides";
import { StaircaseGallery } from "@/components/hero/staircase-gallery";

export function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen pt-20 lg:pt-16 pb-0 lg:pb-12 flex items-center justify-center overflow-hidden bg-[var(--color-bg)]"
    >
      <StaircaseGallery slides={GALLERY_SLIDES} />
    </section>
  );
}
