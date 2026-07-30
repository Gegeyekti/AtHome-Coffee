import Container from "./Container";
import SectionTitle from "./SectionTitle";
import GalleryCard from "./GalleryCard";
import { gallery } from "@/public/images/data/gallery";
import FadeIn from "./FadeIn";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-28 transition-all duration-500"
    >
      <Container>
        <SectionTitle
          subtitle="Gallery"
          title="A Cozy Place to Enjoy Coffee"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((image, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <GalleryCard
                key={index}
                image={image}
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}