import Container from "./Container";
import SectionTitle from "./SectionTitle";
import FadeIn from "./FadeIn";
import { testimonials } from "@/public/images/data/testimonials";

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#faf8f6]">
      <Container>
        <FadeIn>
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Customers Say"
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <FadeIn
              key={item.name}
              delay={index * 0.15}
            >
              <div className="rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl transition">
                <div className="mb-5 text-amber-500 text-xl">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="leading-8 text-gray-600">
                  "{item.text}"
                </p>

                <div className="mt-8">
                  <h4 className="font-semibold">
                    {item.name}
                  </h4>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}