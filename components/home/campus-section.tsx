import PhotoGallerySection from "../ui/photo-gallery-section";
import type { GalleryImage } from "../ui/photo-gallery-dialog";

export default function CampusSection({ photos }: { photos: readonly GalleryImage[] }) {
  return (
    <PhotoGallerySection
      photos={photos}
      id="campus"
      accent="Our"
      title="campus"
      buttonLabel="Explore Yovela"
    />
  );
}
