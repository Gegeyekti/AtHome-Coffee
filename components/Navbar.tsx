"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "./Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const menus = [
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <h1
            className={`text-2xl font-bold transition-colors ${
              scrolled ? "text-[#4B2E2B]" : "text-white"
            }`}
          >
            At Home Coffee & Books
          </h1>
          <ul className="hidden items-center gap-8 md:flex">
            {menus.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`transition hover:text-amber-500 ${
                    scrolled ? "text-gray-700" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={28} className={scrolled ? "text-black" : "text-white"} />
            ) : (
              <Menu
                size={28}
                className={scrolled ? "text-black" : "text-white"}
              />
            )}
          </button>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isMenuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="rounded-b-2xl bg-white shadow-lg">
            <div className="flex flex-col p-6">
              {menus.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b py-4 text-gray-700 last:border-none"
                >
                  {item.label}
                </Link>
              ))}
              <button className="mt-6 rounded-full bg-[#4B2E2B] py-3 text-white transition hover:bg-[#3a221f]">
                Visit Us
              </button>
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
}
