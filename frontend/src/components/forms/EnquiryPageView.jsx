import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react"
import Link from "next/link"
import { EnquiryForm } from "@/components/forms/EnquiryForm"
import { EnquiryInspiration } from "@/components/forms/EnquiryInspiration"
import { SITE } from "@/data/site"

export function EnquiryPageView({ kind, slug, item }) {
  const isEvent = kind === "event"
  const defaultEventType =
    isEvent && item.filter === "corporate-events"
      ? "Corporate Events"
      : isEvent && item.filter === "celebrations"
        ? "Other"
        : "Wedding"

  return (
    <>
      <section className="enquiry-page">
        <div className="container enquiry-page__layout">
          <div className="enquiry-page__intro">
            {isEvent && (
              <Link className="enquiry-page__back" href={`/events/${slug}`}>
                <ArrowLeft size={15} aria-hidden="true" /> Back to the event
              </Link>
            )}
            <p className="eyebrow">Let&apos;s make it memorable</p>
            <h1>
              Let&apos;s talk about <em>{item.title}.</em>
            </h1>
            <p>
              Every celebration begins with a conversation. Share your plans and the dates you have in mind, and
              we&apos;ll take it from there.
            </p>
            <div className="enquiry-page__contact">
              <span>Prefer to reach out directly?</span>
              <a href={`tel:${SITE.phoneLink}`}>
                <Phone size={15} aria-hidden="true" /> {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`}>
                <Mail size={15} aria-hidden="true" /> {SITE.email} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="contact-form-wrap">
            <EnquiryForm key={`${kind}-${slug}`} enquiryFor={item.title} defaultEventType={defaultEventType} />
          </div>
        </div>
      </section>
      <EnquiryInspiration />
    </>
  )
}
