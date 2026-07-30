import Container from "./Container";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28"
    >
      <Container>
        <SectionTitle
          subtitle="Visit Us"
          title="Come and Enjoy Your Coffee"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <iframe
              src="https://www.google.com/maps?q=coffee+At+home+purwokerto&output=embed"
              className="h-[450px] w-full"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h3 className="font-semibold text-xl">
                Address
              </h3>

              <p className="text-gray-600">
                Jl. Moh. Besar No.16, Kertasari, Pabuaran, Kec. Purwokerto Utara, Kabupaten Banyumas, Jawa Tengah 53124
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-xl">
                Opening Hours
              </h3>

              <p className="text-gray-600">
                Everyday
                <br />
                10.00 - 21.00
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-xl">
                Contact
              </h3>

              <p className="text-gray-600">
                085179672945
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}