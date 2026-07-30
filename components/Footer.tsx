import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-stone-900 py-10 text-white">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <h2 className="text-2xl font-bold">
            At Home Coffee & Books
          </h2>

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} At Home Coffee & Books.
            All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}