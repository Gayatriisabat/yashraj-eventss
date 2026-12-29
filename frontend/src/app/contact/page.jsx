import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/common/Reveal"
import { EnquiryForm } from "@/components/forms/EnquiryForm"
import { SITE } from "@/data/site"

export const metadata = {
  title: "Contact & Wedding Enquiries",
  description: "Contact Yashraj Events in Vadgaon Budruk, Pune to plan your celebration.",
}

export default function ContactPage() {
  return (
    <section className="contact-section">
      <div className="container contact-layout">
        <Reveal className="contact-sidebar">
          <p className="eyebrow">We&apos;re here to listen</p>
          <h1>
            Let&apos;s make
            <br />
            <em>something memorable.</em>
          </h1>
          <p className="contact-sidebar__lead">
            Share the early details. We&apos;ll follow up to understand what matters most to you.
          </p>
          <div className="contact-details">
            <a href={`tel:${SITE.phoneLink}`}>
              <span className="contact-details__icon">
                <Phone size={17} aria-hidden="true" />
              </span>
              <span>
                <small>Call us</small>
                <strong>{SITE.phoneDisplay}</strong>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={`mailto:${SITE.email}`}>
              <span className="contact-details__icon">
                <Mail size={17} aria-hidden="true" />
              </span>
              <span>
                <small>Email us</small>
                <strong>{SITE.email}</strong>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={SITE.mapUrl} target="_blank" rel="noreferrer">
              <span className="contact-details__icon">
                <MapPin size={17} aria-hidden="true" />
              </span>
              <span>
                <small>Find us</small>
                <strong>{SITE.address}</strong>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={SITE.wedMeGoodUrl} target="_blank" rel="noreferrer">
              <span className="contact-details__icon">
                <ExternalLink size={17} aria-hidden="true" />
              </span>
              <span>
                <small>Find us on</small>
                <strong>WedMeGood</strong>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="contact-sidebar__note">
            Based in Pune. Enquiries for celebrations in other destinations are welcome.
          </p>
          <Link className="text-link" href="/our-events">
            Browse the portfolio <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.08}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
