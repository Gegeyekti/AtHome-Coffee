import Container from "./Container";
import SectionTitle from "./SectionTitle";
import FadeIn from "./FadeIn";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-28 transition-all duration-500">
      <Container>
        <FadeIn>
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="relative h-[500px] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/about.jpg"
                alt="Interior Cafe"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={false}
              />
            </div>

            <div className="flex flex-col justify-center">
              <SectionTitle subtitle="About Us" title="Every Cup Has a Story" />

              <p className="mb-6 leading-8 text-gray-600">
                Kami percaya secangkir kopi yang baik berasal dari biji pilihan,
                proses roasting yang tepat, dan dibuat dengan sepenuh hati.
              </p>

              <p className="leading-8 text-gray-600">
                Cafe kami menghadirkan suasana hangat untuk bekerja, bertemu
                teman, maupun menikmati waktu sendiri.
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
