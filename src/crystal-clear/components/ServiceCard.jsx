import { ArrowRight, Filter, HousePlug, Settings2, Wrench } from 'lucide-react'

const ICONS = {
  repair: Wrench,
  filter: Filter,
  maintenance: Settings2,
  installation: HousePlug,
}

export default function ServiceCard({ service, onBook, number }) {
  const Icon = ICONS[service.icon]

  return (
    <article className="service-card">
      <div className="service-card__visual">
        <img
          src={service.image}
          alt={service.imageAlt}
          width="1086"
          height="1448"
          loading="lazy"
        />
        <span className="service-card__number" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </span>
      </div>
      <div className="service-card__content">
        <span className="icon-tile icon-tile--service" aria-hidden="true">
          <Icon />
        </span>
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>
        <button type="button" className="service-card__action" onClick={onBook}>
          Book Service
          <span className="sr-only"> – {service.title}</span>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
