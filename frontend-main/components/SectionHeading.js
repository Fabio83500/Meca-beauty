export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="title mt-3">{title}</h2>
      {text && <p className="lead mt-4">{text}</p>}
    </div>
  );
}
