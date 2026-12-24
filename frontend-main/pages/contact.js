import Image from "next/image";
import Link from "next/link";
import Seo from "@/components/Seo";
import { contact, services } from "@/data/services";
import HomeNotice from "@/components/HomeNotice";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact et rendez-vous | Meca Beauty by Anaïs"
        description="Prenez rendez-vous chez Meca Beauty by Anaïs par téléphone au 07 49 43 88 55 ou sur Instagram @meca___beauty. Anaïs vous reçoit chez elle, uniquement sur rendez-vous."
      />

      <section className="container-mb grid gap-14 pb-24 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div className="animate-fade-up">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-prune md:text-6xl">
            Prenons <em className="text-rose">rendez-vous</em>
          </h1>
          <p className="lead mt-6 max-w-md">
            Appelez-moi ou envoyez-moi un message sur Instagram en précisant la prestation souhaitée et vos disponibilités. Je vous réponds
            au plus vite.
          </p>

          <HomeNotice detailed className="mt-8 max-w-xl" />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a href={contact.phoneHref} className="group rounded-[2rem] bg-white p-7 shadow-sm transition hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-petal text-rose">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </span>
              <p className="mt-5 text-sm text-mauve">Par téléphone</p>
              <p className="mt-1 font-serif text-2xl text-prune group-hover:text-rose">{contact.phone}</p>
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener" className="group rounded-[2rem] bg-white p-7 shadow-sm transition hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-petal text-rose">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </span>
              <p className="mt-5 text-sm text-mauve">Sur Instagram</p>
              <p className="mt-1 font-serif text-2xl text-prune group-hover:text-rose">{contact.instagramHandle}</p>
            </a>
          </div>

          <div className="mt-12">
            <p className="eyebrow">Les prestations</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/prestations/${s.slug}`} className="block rounded-full border border-prune/15 px-4 py-1.5 text-sm text-prune hover:border-rose hover:text-rose">
                    {s.name} · {s.price.replace("À partir de", "dès")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ animationDelay: "200ms" }} className="animate-fade-up relative hidden md:block">
          <div className="relative h-full min-h-[32rem] overflow-hidden rounded-arch shadow-soft">
            <Image src="/images/gelx2.jpg" alt="Pose Gel X réalisée chez Meca Beauty" fill priority sizes="45vw" className="object-cover" />
          </div>
          <div className="absolute inset-x-0 -bottom-5 flex justify-center">
            <p className="animate-float whitespace-nowrap rounded-full bg-white px-6 py-3 font-script text-2xl text-rose shadow-soft">À très vite !</p>
          </div>
        </div>
      </section>
    </>
  );
}
