import { SectionWrapper } from "@/components/shared/section-wrapper";
import Image from "next/image";
import { MediaColorToggle } from "@/components/shared/media-color-toggle";

export function BlogPreview() {
  return (
    <SectionWrapper
      id="sucursal"
      className="py-24 lg:py-32 bg-[var(--color-bg)]"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-2 text-center lg:text-left">
            <h2 className="text-display-lg font-bold mb-2">
              SUCURSAL BARBERÍA SUECIA
            </h2>
            <p className="font-serif text-body-lg mb-8 leading-relaxed text-left">
              Me encuentras en el corazón de Providencia, a pasos de Metro Los
              Leones, en <span className="font-semibold">BARBERÍA SUECIA</span>.
            </p>
            <p className="font-serif text-body-lg mb-8 leading-relaxed text-left">
              <span className="font-semibold">Dirección:</span> Nueva
              Providencia #2327, Local 9 y Local 15
            </p>
          </div>

          {/* Image */}
          <MediaColorToggle className="order-1 lg:order-1 relative w-full aspect-[8/5] overflow-hidden bg-gray-200">
            <Image
              src="/media/sucursal.jpeg"
              alt="Sucursal Barbería Suecia - Los Leones"
              fill
              className="object-cover grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
            />
          </MediaColorToggle>
        </div>
      </div>
    </SectionWrapper>
  );
}
