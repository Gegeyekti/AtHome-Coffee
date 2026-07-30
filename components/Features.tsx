import {
  Coffee,
  Wifi,
  Leaf,
  Armchair,
} from "lucide-react";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import FadeIn from "./FadeIn";

const features = [
  {
    icon: Coffee,
    title: "Premium Coffee",
    desc: "Biji kopi pilihan dengan kualitas terbaik.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "Menggunakan bahan yang selalu segar.",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    desc: "Internet cepat untuk bekerja atau belajar.",
  },
  {
    icon: Armchair,
    title: "Cozy Space",
    desc: "Suasana nyaman untuk bersantai.",
  },
];

export default function Features() {
  return (
    <section className="bg-stone-900 py-28 text-white">
      <Container>
        <FadeIn>
          <SectionTitle
            subtitle="Why Choose Us"
            title="More Than Just Coffee"
          />
        </FadeIn>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <FadeIn
                key={feature.title}
                delay={index * 0.1}
              >
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10">
                  <Icon
                    size={40}
                    className="mb-6 text-amber-400"
                  />

                  <h3 className="text-2xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-gray-300">
                    {feature.desc}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}