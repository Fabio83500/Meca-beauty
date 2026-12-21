import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { services } from "@/data/services";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { asPath } = useRouter();

  useEffect(() => setOpen(false), [asPath]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) => (href === "/" ? asPath === "/" : asPath.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-blush/90 shadow-[0_1px_0_rgba(149,33,108,0.08)] backdrop-blur-md" : "bg-blush"
      }`}
    >
      <nav className="container-mb flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Meca Beauty, accueil">
          <Image src="/images/logo-mb.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full" priority />
          <span className="leading-none">
            <span className="block font-serif text-xl text-prune">Meca Beauty</span>
            <span className="block font-script text-lg text-rose">by Anaïs</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-9 text-sm md:flex">
          {links.slice(1).map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative py-2 transition hover:text-rose ${isActive(l.href) ? "text-rose" : "text-ink"}`}
              >
                {l.label}
                {isActive(l.href) && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-rose" />}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="btn-primary px-5 py-2.5">
              Prendre rendez-vous
            </Link>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-prune md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M10 17h10" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-prune/10 md:hidden">
          <ul className="container-mb flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`block py-3 font-serif text-2xl ${isActive(l.href) ? "text-rose" : "text-prune"}`}>
                  {l.label}
                </Link>
                {l.href === "/prestations" && (
                  <ul className="mb-2 border-l border-petal pl-4">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/prestations/${s.slug}`} className="block py-1.5 text-sm text-mauve">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-4">
              <Link href="/contact" className="btn-primary w-full">
                Prendre rendez-vous
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
