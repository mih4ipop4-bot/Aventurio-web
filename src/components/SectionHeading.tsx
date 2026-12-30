type SectionHeadingProps = { eyebrow: string; title: string; id?: string }
export function SectionHeading({ eyebrow, title, id }: SectionHeadingProps) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2 id={id}>{title}</h2></div>
    <span className="section-decoration" aria-hidden="true">✧</span>
  </div>
}
