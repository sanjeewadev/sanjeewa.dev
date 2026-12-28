import { journey } from "@/data/journey";

export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="journey-layout">
          <h2 id="journey-title">My journey.</h2>
          <ul className="journey-list" role="list">
            {journey.map(({ id, title, date, dateTime, description }) => (
              <li className="journey-entry" key={id}>
                <div className="journey-entry-heading">
                  <h3>{title}</h3>
                  {dateTime ? (
                    <time dateTime={dateTime}>{date}</time>
                  ) : (
                    <span>{date}</span>
                  )}
                </div>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
