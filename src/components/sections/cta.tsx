"use client";

import { SectionWrapper } from "@/components/shared/section-wrapper";
import { BookingModal } from "@/components/features/booking-modal";
import { useState } from "react";
import { MediaColorToggle } from "@/components/shared/media-color-toggle";

export function Cta() {
  const scheduleVideos = [
    "/media/schedule/1.mp4",
    "/media/schedule/2.mp4",
    "/media/schedule/3.mp4",
  ];
  const [mobileVideoIndex, setMobileVideoIndex] = useState(0);
  const currentMobileVideo = scheduleVideos[mobileVideoIndex];

  // Desktop Trigger
  const agendaTrigger = (
    <div className="inline-flex flex-col items-center cursor-pointer">
      <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-bold leading-none mb-2 transition-transform duration-300 group-hover:scale-105">
        AGENDA TU
      </h2>
      <p className="font-serif italic text-4xl sm:text-5xl lg:text-8xl leading-none mb-5 lg:mb-6 transition-transform duration-300 group-hover:scale-105 group-hover:text-[var(--color-accent)]">
        Cita
      </p>
      <span className="inline-flex items-center justify-center min-w-24 sm:min-w-28 h-10 sm:h-12 px-4 sm:px-5 border-2 border-[var(--color-accent)] text-[var(--color-accent)] font-serif text-2xl sm:text-4xl leading-none uppercase rounded-xl">
        AQUÍ
      </span>
    </div>
  );

  // Mobile Trigger (Floating)
  const mobileAgendaTrigger = (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3 text-center z-10 w-auto min-w-[200px] cursor-pointer shadow-lg">
      <h2 className="text-xl font-display font-bold leading-tight text-white mb-1">
        AGENDA TU
      </h2>
      <div className="flex items-center justify-center gap-2">
        <p className="font-serif italic text-2xl leading-none text-[var(--color-accent)]">
          cita acá
        </p>
      </div>
    </div>
  );

  return (
    <SectionWrapper id="cta" className="py-16 lg:py-24 bg-[var(--color-bg)]">
      <div className="container-main">
        {/* Mobile Layout */}
        <div className="relative flex justify-center lg:hidden w-full max-w-sm mx-auto">
          <MediaColorToggle className="relative w-full aspect-[9/14] overflow-hidden border border-black/70 bg-black rounded-sm shadow-2xl">
            <video
              key={currentMobileVideo}
              className="h-full w-full object-cover pointer-events-none select-none grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
              src={currentMobileVideo}
              autoPlay
              muted
              playsInline
              preload="metadata"
              controls={false}
              controlsList="nodownload noplaybackrate nofullscreen"
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(event) => event.preventDefault()}
              onEnded={() =>
                setMobileVideoIndex(
                  (prevIndex) => (prevIndex + 1) % scheduleVideos.length,
                )
              }
              aria-hidden="true"
            />
            <BookingModal trigger={mobileAgendaTrigger} />
          </MediaColorToggle>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:items-center lg:gap-12">
          <div className="w-full col-span-2">
            <div className="grid grid-cols-3 gap-3 lg:gap-4">
              {scheduleVideos.map((videoSrc) => (
                <MediaColorToggle
                  key={videoSrc}
                  className="relative aspect-[9/16] overflow-hidden border border-black/70 bg-black"
                >
                  <video
                    className="h-full w-full object-cover pointer-events-none select-none grayscale transition-[filter] duration-800 lg:group-hover:grayscale-0 group-data-[mobile-color=true]:grayscale-0"
                    src={videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controls={false}
                    controlsList="nodownload noplaybackrate nofullscreen"
                    disablePictureInPicture
                    disableRemotePlayback
                    onContextMenu={(event) => event.preventDefault()}
                    aria-hidden="true"
                  />
                </MediaColorToggle>
              ))}
            </div>
          </div>

          <div className="w-full col-span-1 flex justify-end">
            <div className="w-full max-w-[320px] mx-auto text-center self-center lg:self-auto lg:mx-0 group">
              <BookingModal trigger={agendaTrigger} />
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
