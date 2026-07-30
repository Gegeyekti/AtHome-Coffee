import Container from "./Container";
import SectionTitle from "./SectionTitle";
import MenuCard from "./MenuCard";
import { menu } from "@/public/images/data/menu";
import FadeIn from "./FadeIn";

export default function Menu() {
  return (
    <section id="menu" className="py-28 transition-all duration-500 bg-[#faf8f6]">
      <Container>
        <FadeIn>
        <SectionTitle
          subtitle="Signature Menu"
          title="Our Favorite Selections"
        />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {menu.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.1}>
              <MenuCard {...item} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}