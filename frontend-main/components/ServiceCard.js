import Link from "next/link";
import Image from "next/image";

export default function ServiceCard({ service, index }) {
  return (
    <Link href={`/prestations/${service.slug}`} className="group flex w-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-arch sm:aspect-[3/4] bg-petal">
        <Image
          src={service.cover}
          alt={service.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-prune backdrop-blur">
          0{index + 1}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <h3 className="font-serif text-2xl text-prune transition group-hover:text-rose">{service.name}</h3>
        <p className="mb-4 mt-2 text-sm leading-relaxed text-mauve">{service.short}</p>
        <p className="mt-auto flex items-center justify-between border-t border-prune/10 pt-4 text-sm">
          <span className="font-medium text-rose">{service.price}</span>
          <span className="text-prune transition group-hover:translate-x-1">Découvrir →</span>
        </p>
      </div>
    </Link>
  );
}
