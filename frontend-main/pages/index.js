import Link from "next/link";
import Image from "next/image";
import Seo from "@/components/Seo";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import HomeNotice from "@/components/HomeNotice";
import { services, contact } from "@/data/services";

const gallery = ["/images/gel1.jpg", "/images/gelx3.jpg", "/images/semi4.jpg", "/images/gel3.jpg", "/images/pieds3.jpg", "/images/gelx2.jpg"];

const promises = [
  { title: "Sur mesure", text: "Chaque prestation part de vos envies et de votre style. Pas de modèle imposé." },
  { title: "Dans le détail", text: "Précision, préparation soignée et produits professionnels pour un résultat qui dure." },
  { title: "Un cocon rose", text: "Un espace girly et apaisant, où l'on prend le temps de vous écouter." },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Meca Beauty by Anaïs | Prothésiste ongulaire, brow lift et beauté du regard"
        description="Meca Beauty by Anaïs : pose en gel, Gel X, semi-permanent, nail art, brow lift, épilation au fil et strass dentaire. Anaïs vous reçoit chez elle, uniquement sur rendez-vous."
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <span aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-petal/70 blur-3xl" />
        <div className="container-mb relative grid items-center gap-12 pb-20 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-28 md:pt-16">
          <div>
            <p className="eyebrow animate-fade-up">Ongles & regard · sur rendez-vous</p>
            <h1 style={{ animationDelay: "120ms" }} className="animate-fade-up mt-5 font-serif text-5xl leading-[1.05] text-prune md:text-7xl">
              La beauté, <br />
              <em className="text-rose">dans le détail.</em>
            </h1>
            <p style={{ animationDelay: "240ms" }} className="animate-fade-up lead mt-6 max-w-md">
              Bienvenue chez Meca Beauty, là où beauté, douceur et passion se rencontrent. Ongles, sourcils, épilation au fil
              et strass dentaire, réalisés avec soin par Anaïs.
            </p>
            <div style={{ animationDelay: "360ms" }} className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Prendre rendez-vous
              </Link>
              <Link href="/prestations" className="btn-ghost">
                Voir les prestations
              </Link>
            </div>
            <HomeNotice className="animate-fade-up mt-6 w-fit" />
            <p style={{ animationDelay: "480ms" }} className="animate-fade-up mt-10 flex items-center gap-3 text-sm text-mauve">
              <span className="whitespace-nowrap font-script text-3xl text-rose">by Anaïs</span>
              <span className="h-px w-10 bg-prune/20" />
              prothésiste ongulaire diplômée
            </p>
          </div>

          <div style={{ animationDelay: "200ms" }} className="animate-fade-up relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-arch shadow-soft">
              <Image src="/images/gel1.jpg" alt="Pose en gel dégradé rose réalisée chez Meca Beauty" fill priority sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 w-36 overflow-hidden rounded-full border-[6px] border-blush shadow-soft md:-left-12 md:w-44">
              <div className="relative aspect-square">
                <Image src="/images/institut.jpg" alt="L'espace de pose de Meca Beauty" fill sizes="180px" className="object-cover" />
              </div>
            </div>
            <div className="animate-float absolute -right-2 top-10 rounded-2xl bg-white px-4 py-3 shadow-soft md:-right-6">
              <p className="text-xs text-mauve">Pose complète</p>
              <p className="font-serif text-xl text-prune">dès 40 €</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prestations */}
      <section className="container-mb py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Prestations" title="Ce que je vous propose" />
          <Link href="/prestations" className="text-sm text-prune underline-offset-4 hover:text-rose hover:underline">
            Toutes les prestations →
          </Link>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 100} className="flex">
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* À propos */}
      <section className="bg-white/70 py-24">
        <div className="container-mb grid items-center gap-14 md:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/anais-ongles.jpg" alt="Anaïs pendant une pose d'ongles" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
            </div>
            <p className="absolute -bottom-6 right-4 rounded-full bg-rose px-5 py-2 text-sm text-white shadow-soft">Passionnée depuis 2018</p>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow">À propos</p>
            <h2 className="title mt-3">
              Je m&apos;appelle Anaïs, <br />
              <em className="text-rose">amoureuse du rose et du détail.</em>
            </h2>
            <p className="lead mt-6">
              Passionnée par le monde des ongles depuis 2018, j&apos;ai fait de cette passion mon métier en obtenant mon diplôme de prothésiste
              ongulaire. Chez Meca Beauty, j&apos;ai créé une ambiance chaleureuse et bienveillante où chaque cliente se sent unique, belle et
              écoutée.
            </p>
            <ul className="mt-8 grid grid-cols-3 gap-4 border-y border-prune/10 py-6 text-center">
              <li>
                <p className="font-serif text-3xl text-prune">2018</p>
                <p className="mt-1 text-xs text-mauve">premières poses</p>
              </li>
              <li>
                <p className="font-serif text-3xl text-prune">4</p>
                <p className="mt-1 text-xs text-mauve">diplômes beauté</p>
              </li>
              <li>
                <p className="font-serif text-3xl text-prune">100 %</p>
                <p className="mt-1 text-xs text-mauve">sur mesure</p>
              </li>
            </ul>
            <Link href="/a-propos" className="btn-ghost mt-8">
              Découvrir l&apos;espace
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Promesses */}
      <section className="container-mb py-24">
        <Reveal>
          <SectionHeading center eyebrow="L'expérience Meca Beauty" title="Un moment rien que pour vous" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="rounded-[2rem] border border-prune/10 bg-white p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-petal font-serif text-lg text-rose">{i + 1}</span>
              <h3 className="mt-5 font-serif text-2xl text-prune">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mauve">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Réalisations */}
      <section className="py-10">
        <div className="container-mb flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Réalisations" title="Quelques poses récentes" />
          <a href={contact.instagram} target="_blank" rel="noopener" className="text-sm text-prune underline-offset-4 hover:text-rose hover:underline">
            Suivre {contact.instagramHandle} →
          </a>
        </div>
        <div className="container-mb mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={i * 80} className={i % 2 ? "lg:mt-8" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={src} alt="Réalisation ongles Meca Beauty" fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition duration-500 hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
