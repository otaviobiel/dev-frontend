interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  avatar: string;
  stars: number;
}

export default function TestimonialCard({
  name, role, text, avatar, stars,
}: TestimonialCardProps) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-top">
        <div className="avatar" aria-hidden="true">{avatar}</div>
        <div><strong>{name}</strong><span>{role}</span></div>
      </div>
      <p className="testimonial-copy">“{text}”</p>
      <div className="rating" aria-label={`Avaliação ${stars} de 5`}>
        {"★".repeat(Math.max(0, Math.min(5, stars)))}
        <span>{"★".repeat(5 - Math.max(0, Math.min(5, stars)))}</span>
      </div>
    </article>
  );
}
