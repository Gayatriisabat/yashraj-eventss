"use client"

import { useId, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { SITE } from "../../data/site"
import { buildWhatsAppUrl } from "../../lib/whatsapp"
import { MultiDateCalendar } from "./MultiDateCalendar"

const eventTypes = ["Wedding", "Corporate Events", "Birthday", "Private Party", "College Event", "Destination Event", "Photography & Videography", "Other"]

export function EnquiryForm({ enquiryFor = "Following Event", defaultEventType = "", formId = "enquiry", headingId }) {
  const uid = useId()
  const fieldId = (name) => `${uid}-${name}`
  const [values, setValues] = useState({ name: "", phone: "", email: "", eventType: defaultEventType, location: "", guests: "", budget: "", details: "" })
  const [dates, setDates] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [whatsappLink, setWhatsappLink] = useState(null)

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setFeedback(null)
    setWhatsappLink(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const phoneIsValid = /^[+]?\d[\d\s()-]{7,18}$/.test(values.phone.trim())
    const emailIsValid = !values.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())

    if (!values.name.trim() || !values.eventType || !phoneIsValid || !emailIsValid) {
      setFeedback({
        type: "error",
        text: "Please enter your name, a valid phone number and event type. If you add an email, please check it is valid."
      })
      return
    }

    if (!dates.length) {
      setFeedback({
        type: "error",
        text: "Please select at least one preferred date."
      })
      return
    }

    if (values.guests && (!Number.isInteger(Number(values.guests)) || Number(values.guests) < 1)) {
      setFeedback({
        type: "error",
        text: "Guest count must be a whole number greater than zero."
      })
      return
    }

    const whatsappUrl = buildWhatsAppUrl(values, dates, enquiryFor)
    if (!whatsappUrl) {
      setFeedback({
        type: "error",
        text: "WhatsApp is not configured. Please contact us by phone."
      })
      return
    }

    const whatsappWindow = window.open(whatsappUrl, "_blank")
    if (whatsappWindow) {
      whatsappWindow.opener = null
      setWhatsappLink(null)
      setFeedback({
        type: "notice",
        text: "WhatsApp opened with your details. Review the message and tap Send to submit your enquiry."
      })
    } else {
      setWhatsappLink(whatsappUrl)
      setFeedback({
        type: "notice",
        text: "Your browser blocked the WhatsApp pop-up. Use this link to continue."
      })
    }
  }

  return (
    <form className="enquiry-form" id={formId} onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="eyebrow">Start a conversation</p>
        <h2 id={headingId}>Tell us what <em>you imagine.</em></h2>
        <p>Share a few details and we will take it from there.</p>
      </div>
      <div className="form-grid">
        <label className="form-field" htmlFor={fieldId("name")}><span>Full name <b>*</b></span><input id={fieldId("name")} name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={update("name")} required /></label>
        <label className="form-field" htmlFor={fieldId("phone")}><span>Phone number <b>*</b></span><input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 00000 00000" value={values.phone} onChange={update("phone")} required /></label>
        <label className="form-field" htmlFor={fieldId("email")}><span>Email address (optional)</span><input id={fieldId("email")} name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={update("email")} /></label>
        <label className="form-field" htmlFor={fieldId("event-type")}><span>Event type <b>*</b></span><select id={fieldId("event-type")} name="eventType" value={values.eventType} onChange={update("eventType")} required><option value="" disabled>Select an occasion</option>{eventTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
        <MultiDateCalendar selected={dates} onChange={(nextDates) => { setDates(nextDates); setFeedback(null); setWhatsappLink(null) }} />
        <label className="form-field" htmlFor={fieldId("location")}><span>Preferred location</span><select id={fieldId("location")} name="location" value={values.location} onChange={update("location")}><option value="">Choose a location</option>{SITE.locations.map((location) => <option key={location} value={location}>{location}</option>)}</select></label>
        <label className="form-field" htmlFor={fieldId("guests")}><span>Number of guests</span><input id={fieldId("guests")} name="guests" type="number" min="1" inputMode="numeric" placeholder="Approximate count" value={values.guests} onChange={update("guests")} /></label>
        <label className="form-field form-field--wide" htmlFor={fieldId("budget")}><span>Estimated budget</span><input id={fieldId("budget")} name="budget" placeholder="Optional, in INR" value={values.budget} onChange={update("budget")} /></label>
        <label className="form-field form-field--wide" htmlFor={fieldId("details")}><span>Additional details</span><textarea id={fieldId("details")} name="details" rows="4" placeholder="A little about your vision, venue or plans so far..." value={values.details} onChange={update("details")} /></label>
      </div>
      {feedback && <p className={`form-feedback form-feedback--${feedback.type}`} role="status">{feedback.text}{whatsappLink && <> <a href={whatsappLink} target="_blank" rel="noreferrer">Open WhatsApp</a></>}</p>}
      <div className="form-actions"><button className="button button--dark" type="submit">Continue in WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></button><p>We&apos;ll open WhatsApp with your details. Review the message and tap Send to submit.</p></div>
    </form>
  )
}
