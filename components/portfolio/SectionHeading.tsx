type SectionHeadingProps = {
  id: string;
  chapter: string;
  title: string;
  description: string;
};

export function SectionHeading({ id, chapter, title, description }: SectionHeadingProps) {
  return (
    <header className="section-header">
      <div>
        <span className="section-kicker">{chapter}</span>
        <h2 id={id}>{title}</h2>
      </div>
      <p className="section-header__desc">{description}</p>
    </header>
  );
}
