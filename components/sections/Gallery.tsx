import { galleryImages } from "@/lib/data/gallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Life at Navbharat Public School"
          subtitle="Moments from our classrooms, celebrations and campus."
          align="center"
          className="mx-auto mb-14"
        />
        <GalleryGrid images={galleryImages} />
      </Container>
    </section>
  );
}
