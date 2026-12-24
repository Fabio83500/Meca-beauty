import Image from "next/image";
import Link from "next/link";
import Seo from "@/components/Seo";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const timeline = [
  { date: "2018", text: "Le début de la passion pour les ongles." },
  { date: "Septembre 2024", text: "Diplôme de prothésiste ongulaire et formation au brow lift." },
  { date: "Mai 2025", text: "Diplôme d'épilation au fil." },
  { date: "Octobre 2025", text: "Diplôme de pose de strass dentaire." },
];

export default function APropos() {
  return (
    <>
      <Seo
        title="À propos : Anaïs et son espace | Meca Beauty"
        description="Découvrez Anaïs, fondatrice de Meca Beauty, prothésiste ongulaire passionnée depuis 2018, qui vous reçoit chez elle, sur rendez-vous, dans un espace rose, girly et apaisant."
        image="/images/institut.jpg"
      />

      <section className="container-mb grid items-center gap-12 pb-16 pt-10 md:grid-cols-2 md:pt-16">
        <div className="animate-fade-up">
          <p className="eyebrow">À propos</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-prune md:text-6xl">
            Là où la beauté <em className="text-rose">rencontre la passion</em>
          </h1>
          <p className="lead mt-6">
            Bienvenue chez Meca Beauty, là où beauté, douceur et passion se rencontrent.
          </p>
        </div>
        <div style={{ animationDelay: "200ms" }} className="animate-fade-up relative aspect-[16/11] overflow-hidden rounded-[2rem] shadow-soft">
          <Image src="/images/institut.jpg" alt="L'espace de pose de Meca Beauty" fill priority sizes="(min-width: 768px) 50vw, 90vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-white/70 py-24">
        <div className="container-mb grid items-start gap-14 md:grid-cols-[1fr_1.2fr]">
          <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-arch">
            <Image src="/images/anais-ongles.jpg" alt="Anaïs, fondatrice de Meca Beauty" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
          </Reveal>
          <Reveal delay={150}>
            <p className="font-script text-4xl text-rose">Je m&apos;appelle Anaïs</p>
            <h2 className="title mt-2">Fondatrice de Meca Beauty</h2>
            <div className="lead mt-6 space-y-5">
              <p>
                Passionnée par le monde des ongles depuis 2018, j&apos;ai décidé de transformer cette passion en métier en obtenant mon diplôme de
                prothésiste ongulaire en septembre 2024.
              </p>
              <p>
                Amoureuse du rose et du détail, j&apos;aime créer une ambiance chaleureuse et bienveillante où chaque cliente se sent unique,
                belle et écoutée.
              </p>
              <p>
                Mon objectif est simple : que vous vous sentiez belle, confiante et épanouie après chaque rendez-vous.
              </p>
            </div>

            <ol className="mt-10 space-y-0 border-l border-petal">
              {timeline.map((t) => (
                <li key={t.date} className="relative pb-6 pl-8 last:pb-0">
                  <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-blush bg-rose" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">{t.date}</p>
                  <p className="mt-1 text-prune">{t.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="container-mb py-24">
        <SectionHeading
          center
          eyebrow="L'espace"
          title="Un espace rose, pensé pour vous"
          text="Anaïs vous accueille chez elle, uniquement sur rendez-vous, dans un espace girly et apaisant où vous pouvez prendre du temps pour vous et ressortir avec le sourire."
        />
        <Reveal className="mt-14 grid gap-4 md:grid-cols-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:col-span-1">
            <Image src="/images/diplomes.jpg" alt="Les diplômes d'Anaïs" fill sizes="(min-width: 768px) 33vw, 90vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:col-span-2 md:aspect-auto">
            <Image src="/images/institut-2.jpg" alt="Le poste de pose de Meca Beauty" fill sizes="(min-width: 768px) 66vw, 90vw" className="object-cover" />
          </div>
        </Reveal>
        <div className="mt-12 text-center">
          <Link href="/prestations" className="btn-ghost">
            Voir les prestations
          </Link>
        </div>
      </section>

      <CtaBand title="Venez découvrir l'expérience Meca Beauty" />
    </>
  );
}
