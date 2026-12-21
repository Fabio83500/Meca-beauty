export default function Faq({ items }) {
  return (
    <div className="divide-y divide-prune/10 border-y border-prune/10">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-prune">
            {item.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-petal text-rose transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl leading-relaxed text-mauve">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
