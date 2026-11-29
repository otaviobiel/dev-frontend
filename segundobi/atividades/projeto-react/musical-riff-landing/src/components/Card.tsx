interface CardProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon: string;
}

export default function Card({ eyebrow, title, description, icon }: CardProps) {
  return (
    <article className="feature-card">
      <span className="feature-icon" aria-hidden="true">{icon}</span>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-line" />
    </article>
  );
}
