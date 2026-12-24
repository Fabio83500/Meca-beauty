import Link from "next/link";
import Image from "next/image";
import Seo from "@/components/Seo";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import HomeNotice from "@/components/HomeNotice";
import SectionHeading from "@/components/SectionHeading";
import { services, getService } from "@/data/services";

export default function ServicePage({ slug }) {
  const s = getService(slug);
  const others = services.filter((o) => o.slug !== slug);

  return (
    <>
      <Seo title={s.seo.title} description={s.seo.description} image={s.hero} />

      {/* En-tête */}
      <section className="container-mb grid items-center gap-12 pb-16 pt-8 md:grid-cols-[1.1fr_1fr] md:pt-14">
        <div className="animate-fade-up">
          <nav className="text-xs text-mauve" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-rose">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/prestations" className="hover:text-rose">Prestations</Link>
            <span className="mx-2">/</span>
            <span className="text-prune">{s.name}</span>
          </nav>
          <p className="mt-8 font-script text-4xl text-rose">{s.tagline}</p>
          <h1 className="mt-2 font-serif text-5xl leading-tight text-prune md:text-6xl">{s.name}</h1>
          <p className="lead mt-6 max-w-lg">{s.intro[0]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-primary">
              Prendre rendez-vous
            </Link>
            <p className="font-serif text-2xl text-prune">
              {s.price} <span className="font-sans text-sm text-mauve">{s.priceNote}</span>
            </p>
          </div>
          <HomeNotice className="mt-6 max-w-lg" />
        </div>
        <div style={{ animationDelay: "200ms" }} className="animate-fade-up relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-arch shadow-soft">
            <Image src={s.hero} alt={s.name} fill priority sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Présentation + offres */}
      <section className="bg-white/70 py-24">
        <div className="container-mb grid gap-14 md:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="La prestation" title="Ce qu'il faut savoir" />
            {s.intro.slice(1).map((p) => (
              <p key={p} className="lead mt-5">
                {p}
              </p>
            ))}
            {s.side !== s.hero && (
              <div className="relative mt-10 hidden aspect-[4/5] max-w-xs overflow-hidden rounded-[2rem] md:block">
                <Image src={s.side} alt="" fill sizes="320px" className="object-cover" />
              </div>
            )}
          </div>
          <Reveal delay={150}>
            <p className="eyebrow">Au choix</p>
            <ul className="mt-6 divide-y divide-prune/10 border-y border-prune/10">
              {s.offers.map((o) => (
                <li key={o.name} className="flex gap-5 py-6">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose" />
                  <div>
                    <h3 className="font-serif text-2xl text-prune">{o.name}</h3>
                    <p className="mt-1 leading-relaxed text-mauve">{o.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Déroulé */}
      <section className="container-mb py-24">
        <Reveal>
          <SectionHeading center eyebrow="Votre rendez-vous" title="Comment ça se passe" />
        </Reveal>
        <ol className={`mt-14 grid gap-6 sm:grid-cols-2 ${s.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {s.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className="rounded-[2rem] bg-petal/60 p-7">
              <span className="font-serif text-4xl text-rose">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-2xl text-prune">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mauve">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Galerie */}
      {s.gallery.length > 0 && (
        <section className="container-mb pb-12">
          <SectionHeading eyebrow="Réalisations" title="Mes dernières créations" />
          <div className="mt-12 space-y-14">
            {s.gallery.map((g) => (
              <div key={g.title}>
                {s.gallery.length > 1 && <h3 className="mb-5 font-serif text-2xl text-prune">{g.title}</h3>}
                <div className={`grid gap-4 ${g.images.length > 2 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2 md:max-w-2xl"}`}>
                  {g.images.map((src, i) => (
                    <Reveal key={src} delay={i * 80} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                      <Image src={src} alt={`${g.title}, Meca Beauty`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-500 hover:scale-105" />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="container-mb grid gap-12 py-20 md:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow="Questions fréquentes" title="Vos questions" text="Une autre question ? Écrivez-moi sur Instagram, je vous réponds avec plaisir." />
        <Faq items={s.faq} />
      </section>

      {/* Autres prestations */}
      <section className="container-mb py-12">
        <p className="eyebrow">Découvrir aussi</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/prestations/${o.slug}`} className="group flex items-center gap-4 rounded-full bg-white p-2 pr-6 shadow-sm transition hover:shadow-soft">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                <Image src={o.cover} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span>
                <span className="block font-serif text-lg text-prune group-hover:text-rose">{o.name}</span>
                <span className="block text-xs text-mauve">{o.price}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Prête pour votre rendez-vous ?" />
    </>
  );
}

export function getStaticPaths() {
  return { paths: services.map((s) => ({ params: { slug: s.slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
