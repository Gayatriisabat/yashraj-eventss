import { SITE } from "../data/site"

function getConfiguredNumber() {
  const number = SITE.whatsappNumber.replace(/\D/g, "")
  return number.length >= 10 && !SITE.whatsappNumber.includes("REPLACE_WITH") ? number : null
}

function formatFieldList(fields) {
  return fields
    .filter(([, value]) => typeof value === "string" && value.trim())
    .map(([label, value]) => `- ${label}: ${value.trim()}`)
    .join("\n")
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return value

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function buildWhatsAppUrl(values, dates = [], enquiryFor = "Following Event") {
  const number = getConfiguredNumber()
  if (!number) return null

  const eventDetails = [
    ["Enquiry", enquiryFor !== "Following Event" ? enquiryFor : ""],
    ["Event type", values.eventType],
    ["Preferred dates", dates.length ? dates.map(formatDate).join(", ") : values.eventDate],
    ["Preferred location", values.location],
    ["Number of guests", values.guests],
    ["Estimated budget", values.budget],
  ]

  const contactDetails = [
    ["Name", values.name],
    ["Phone", values.phone],
    ["Email", values.email],
  ]

  const sections = [
    `*New Event Enquiry - ${SITE.brand}*`,
    `Hello ${SITE.brand},\n\nI would like to enquire about planning an event.`,
    `*Event Details*\n${formatFieldList(eventDetails)}`,
    `*Contact Details*\n${formatFieldList(contactDetails)}`,
    values.details.trim() ? `*Additional Notes*\n${values.details.trim()}` : "",
    "Thank you!",
  ].filter(Boolean)

  const message = sections.join("\n\n")
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function getWhatsAppContactUrl() {
  const number = getConfiguredNumber()
  return number ? `https://wa.me/${number}` : null
}
