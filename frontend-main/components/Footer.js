import Link from "next/link";
import Image from "next/image";
import { contact, services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="bg-prune text-white/80">
      <div className="container-mb grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/logo-mb.jpg" alt="" width={56} height={56} className="h-14 w-14 rounded-full" />
            <span className="leading-none">
              <span className="block font-serif text-2xl text-white">Meca Beauty</span>
              <span className="block font-script text-xl text-petal">by Anaïs</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Beauté des ongles et du regard dans un espace rose et apaisant. Anaïs vous reçoit chez elle, uniquement sur rendez-vous.
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-petal">Prestations</p>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/prestations/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-petal">Rendez-vous</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={contact.phoneHref} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener" className="hover:text-white">
                Instagram {contact.instagramHandle}
              </a>
            </li>
            <li>
              <Link href="/a-propos" className="hover:text-white">
                À propos
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-mb flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Meca Beauty. Tous droits réservés.</span>
          <span className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-white">
              Mentions légales
            </Link>
            <span>
              Site réalisé par{" "}
              <a href="https://www.mfagency.fr" target="_blank" rel="noopener" className="underline hover:no-underline">
                MF Agency
              </a>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
