import Link from "next/link";
import Image from "next/image";
import Seo from "@/components/Seo";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import HomeNotice from "@/components/HomeNotice";
import { services } from "@/data/services";

export default function Prestations() {
  return (
    <>
      <Seo
        title="Prestations et tarifs | Meca Beauty by Anaïs"
        description="Beauté des ongles, brow lift, épilation au fil et strass dentaire : découvrez toutes les prestations de Meca Beauty by Anaïs et leurs tarifs."
      />
      <section className="container-mb pb-10 pt-12 text-center md:pt-20">
        <p className="eyebrow animate-fade-up">Prestations</p>
        <h1 style={{ animationDelay: "120ms" }} className="animate-fade-up mt-4 font-serif text-5xl text-prune md:text-6xl">
          Prendre soin de vous, <em className="text-rose">du regard au bout des ongles</em>
        </h1>
        <p style={{ animationDelay: "240ms" }} className="animate-fade-up lead mx-auto mt-6 max-w-2xl">
          Chaque prestation est réalisée avec soin, dans le respect de vos envies et de votre style, pour un résultat élégant, moderne et
          durable.
        </p>
        <HomeNotice className="animate-fade-up mx-auto mt-6 max-w-md text-left" />
      </section>

      <section className="container-mb space-y-24 py-16">
        {services.map((s, i) => (
          <article key={s.slug} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <Reveal className={`relative aspect-[4/5] overflow-hidden rounded-arch ${i % 2 ? "md:order-2" : ""}`}>
              <Image src={s.cover} alt={s.name} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
            </Reveal>
            <Reveal delay={150}>
              <p className="font-serif text-6xl text-petal">0{i + 1}</p>
              <h2 className="title mt-2">{s.name}</h2>
              <p className="lead mt-4">{s.short}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.offers.map((o) => (
                  <li key={o.name} className="rounded-full bg-white px-4 py-1.5 text-sm text-prune shadow-sm">
                    {o.name}
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-serif text-2xl text-rose">
                {s.price} <span className="font-sans text-sm text-mauve">{s.priceNote}</span>
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href={`/prestations/${s.slug}`} className="btn-primary">
                  Découvrir
                </Link>
                <Link href="/contact" className="btn-ghost">
                  Réserver
                </Link>
              </div>
            </Reveal>
          </article>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
