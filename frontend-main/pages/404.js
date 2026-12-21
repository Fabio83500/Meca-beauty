import Link from "next/link";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page introuvable | Meca Beauty" description="Cette page n'existe pas ou a été déplacée." />
      <section className="container-mb flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-script text-5xl text-rose">Oups…</p>
        <h1 className="title mt-4">Cette page s&apos;est fait la malle</h1>
        <p className="lead mt-4">Elle n&apos;existe pas ou a été déplacée.</p>
        <Link href="/" className="btn-primary mt-8">
          Retour à l&apos;accueil
        </Link>
      </section>
    </>
  );
}
