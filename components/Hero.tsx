import Container from "./Container";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center">
      <div className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,.35)_100%)]" />
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold leading-tight text-white lg:text-7xl">
            Crafted Coffee, Comfort in Every Cup.
          </h1>
          <p className="mt-8 text-lg leading-8 text-gray-200">
            Nikmati kopi terbaik dengan suasana hangat dan interior modern.
          </p>
          <div className="mt-10 flex gap-4">
            <Button>Explore Menu</Button>
            <Button variant="outline">Visit Us</Button>
          </div>
          <div className="mt-20 flex items-center gap-3 text-white">
            <div className="h-10 w-[1px] bg-white animate-pulse"></div>
            <span className="text-sm tracking-[0.3em] uppercase">
              Scroll Down
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
