import { contact } from "@/data/services";

// Rappelle que les prestations ont lieu chez Anaïs, uniquement sur rendez-vous.
export default function HomeNotice({ detailed = false, className = "" }) {
  return (
    <div className={`flex items-start gap-3 rounded-2xl border border-rose/20 bg-white/80 px-4 py-3 text-sm text-prune ${className}`}>
      <svg className="mt-0.5 h-5 w-5 shrink-0 text-rose" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 9v11h5v-6h4v6h5V9" />
      </svg>
      <p>
        <span className="font-medium">{contact.home}</span>
        {detailed && <span className="mt-1 block text-mauve">{contact.homeDetail}</span>}
      </p>
    </div>
  );
}
