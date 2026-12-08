import './Card.css';

function Card({ title, accent = 'indigo', children }) {
  const titleId = `${title.toLowerCase().replace(/\s+/g, '-')}-title`;

  return (
    <section className={`card card--${accent}`} aria-labelledby={titleId}>
      <h2 className="card__title" id={titleId}>
        {title}
      </h2>
      <div className="card__body">{children}</div>
    </section>
  );
}

export default Card;