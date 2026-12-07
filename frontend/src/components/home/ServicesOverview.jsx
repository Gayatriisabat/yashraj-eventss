import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { SERVICES } from "../../data/services"
import { Reveal } from "../common/Reveal"
import { SectionHeading } from "../common/SectionHeading"

export function ServicesOverview() {
  return (
    <section className="section services-overview" id="services-overview">
      <div className="container">
        <div className="section-head-row">
          <SectionHeading eyebrow="What we do" title="Celebrations, thoughtfully curated." description="From the first sketch to the final toast, we bring every moving part together with care." />
          <Link className="text-link section-head-row__link" href="/services">Discover our services <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <Reveal>
          <ul className="service-overview-list">
            {SERVICES.map((service) => {
              const ServiceIcon = service.icon
              return (
                <li key={service.slug} className="service-overview-list__item">
                  <Link className="service-overview-list__link" href={`/enquire/service/${service.slug}`}>
                    <ServiceIcon className="service-overview-list__icon" size={22} strokeWidth={1.6} aria-hidden="true" />
                    <span className="service-overview-list__copy">
                      <span className="service-overview-list__title">{service.title}</span>
                      <span className="service-overview-list__description">{service.description}</span>
                    </span>
                    <ArrowUpRight className="service-overview-list__arrow" size={17} aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
