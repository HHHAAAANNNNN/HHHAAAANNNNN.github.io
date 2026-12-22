export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  accent,
  description,
  tone = "light",
}) {
  return (
    <div className={`section-heading section-heading--${tone}`}>
      <div className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__eyebrow">{eyebrow}</span>
        <span className="section-heading__rule" aria-hidden="true" />
      </div>
      <div className="section-heading__main">
        <h2 className="section-heading__title" id={id}>
          {title} {accent ? <em>{accent}</em> : null}
        </h2>
        {description ? (
          <p className="section-heading__desc">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
