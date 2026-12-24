import { contact } from "@/data/services";
import Reveal from "./Reveal";

export default function CtaBand({ title = "Envie de prendre du temps pour vous ?", text = "Anaïs vous reçoit chez elle, uniquement sur rendez-vous. Réservez par téléphone ou en message sur Instagram : l'adresse vous est communiquée à la confirmation." }) {
  return (
    <section className="container-mb py-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-petal px-6 py-16 text-center md:px-16">
        <span aria-hidden className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/40" />
        <span aria-hidden className="pointer-events-none absolute -bottom-16 -right-8 h-56 w-56 rounded-full bg-rose/10" />
        <p className="font-script text-3xl text-rose">Meca Beauty</p>
        <h2 className="title mx-auto mt-2 max-w-2xl">{title}</h2>
        <p className="lead mx-auto mt-4 max-w-xl">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={contact.phoneHref} className="btn-primary">
            Appeler le {contact.phone}
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener" className="btn-ghost bg-white/60">
            Écrire sur Instagram
          </a>
        </div>
      </Reveal>
    </section>
  );
}
