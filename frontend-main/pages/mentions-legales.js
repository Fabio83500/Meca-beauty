import Seo from "@/components/Seo";

// TODO : compléter les informations de l'éditrice (statut, SIRET, adresse) avec Anaïs.
const sections = [
  {
    title: "1. Éditrice du site",
    text: "Le site mecabeauty.fr est édité par Meca Beauty, entreprise d'Anaïs [nom], [statut juridique], SIRET [à compléter], dont le siège est situé [adresse à compléter]. Téléphone : 07 49 43 88 55. Responsable de la publication : Anaïs [nom].",
  },
  {
    title: "2. Hébergement",
    text: "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).",
  },
  {
    title: "3. Conception",
    text: "Le site a été conçu et réalisé par MF Agency (www.mfagency.fr).",
  },
  {
    title: "4. Propriété intellectuelle",
    text: "L'ensemble du contenu du site (textes, photographies, logos) est la propriété exclusive de Meca Beauty, sauf mention contraire. Toute reproduction, distribution ou utilisation sans autorisation écrite préalable est interdite.",
  },
  {
    title: "5. Données personnelles",
    text: "Aucune donnée personnelle n'est collectée par formulaire sur ce site. Les prises de rendez-vous se font par téléphone ou via Instagram. Pour toute question relative à vos données, vous pouvez contacter Meca Beauty au 07 49 43 88 55.",
  },
  {
    title: "6. Responsabilité et liens",
    text: "Meca Beauty s'efforce d'assurer l'exactitude des informations publiées, notamment les tarifs, donnés à titre indicatif. Le site peut contenir des liens vers des sites externes dont Meca Beauty ne saurait être tenue responsable.",
  },
  {
    title: "7. Droit applicable",
    text: "Les présentes mentions légales sont soumises au droit français.",
  },
];

export default function MentionsLegales() {
  return (
    <>
      <Seo title="Mentions légales | Meca Beauty" description="Mentions légales du site Meca Beauty by Anaïs." />
      <section className="container-mb max-w-3xl py-16 md:py-24">
        <p className="eyebrow">Informations</p>
        <h1 className="mt-4 font-serif text-5xl text-prune">Mentions légales</h1>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-2xl text-prune">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-mauve">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
