type SectionHeadingProps = { eyebrow: string; title: string }
export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
    <span className="section-decoration" aria-hidden="true">✧</span>
  </div>
}
