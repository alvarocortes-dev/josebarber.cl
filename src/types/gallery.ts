export interface GallerySlide {
  id: number;
  leftImage: {
    src: string;
    alt: string;
    blurDataURL?: string;
  };
  rightImage: {
    src: string;
    alt: string;
    blurDataURL?: string;
  };
  tagline: string;
  caption?: string;
}
