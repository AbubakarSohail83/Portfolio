type SectionHeadingProps = {
  id: string;
  chapter: string;
  title: string;
  description: string;
  align?: "left" | "split";
};

export function SectionHeading({
  id,
  chapter,
  title,
  description,
  align = "split",
}: SectionHeadingProps) {
  return (
    <header className={`chapter-heading chapter-heading--${align}`}>
      <div>
        <p className="chapter-kicker">{chapter}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <p className="chapter-intro">{description}</p>
    </header>
  );
}
